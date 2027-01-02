import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { createServer as createHTTPServer } from 'node:http';
import { discoveryFixture } from './discovery-fixture.js';

// Render-only component checks. No browser or browser-test dependency.
let vite, HumanTask;
let tools, changes, Workspace;
before(async () => {
  vite = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)), configFile: false,
    server: { middlewareMode: true, hmr: { server: createHTTPServer() } }, appType: 'custom' });
  ({ HumanTask } = await vite.ssrLoadModule('/src/human-task.jsx'));
  tools = await vite.ssrLoadModule('/src/discovery-tools.jsx');
  changes = await vite.ssrLoadModule('/src/discovery-changes.jsx');
  ({ Workspace } = await vite.ssrLoadModule('/src/discovery.jsx'));
});
after(async () => { await vite?.close(); });

const task = { id: 'example', name: 'ask_user', title: 'Identify current deliverable',
  instructions: 'What do you build or do for customers?', expected: 'Concrete value proposition and workflow impact', query: '', url: '' };
const render = (value = task, disabled = false) => renderToStaticMarkup(React.createElement(HumanTask, {
  task: value, disabled, onDirty() {}, onSubmit() {},
}));

test('questions show the question and answer box immediately, without technical task labels', () => {
  const html = render();
  assert.match(html, /What do you build or do for customers\?/);
  assert.match(html, /<textarea/);
  assert.match(html, /Send answer/);
  assert.match(html, /Help me answer/);
  assert.doesNotMatch(html, /<select|Task outcome|Return to continue|Identify current deliverable|value proposition|YOUR ACTION|I have a result/);
});

test('research explains where to look, what to send and which source details are needed', () => {
  const html = render({ ...task, name: 'search_web', query: 'invoice automation case',
    instructions: 'Find one customer example.', expected: 'Paste a sentence about the work done.' });
  assert.match(html, /Search in a new tab/);
  assert.match(html, /What to paste below:/);
  assert.match(html, /Website link \(required\)/);
  assert.match(html, /Date you checked it \(required\)/);
  assert.match(html, /Send what I found/);
  assert.match(html, /Help me with this/);
  assert.match(html, /I couldn’t open it/);
  assert.match(html, /target="_blank" rel="noreferrer"/);
});

test('answer and help controls are disabled during generation', () => {
  const html = render(task, true);
  assert.match(html, /<textarea[^>]*disabled/);
  assert.match(html, /<button[^>]*disabled[^>]*>Send answer/);
  assert.match(html, /<button[^>]*disabled[^>]*>Help me answer/);
});

test('an existing question takes precedence over assistant-facing task directions', () => {
  const html = renderToStaticMarkup(React.createElement(HumanTask, {
    task: { ...task, instructions: 'Ask the user to name one thing they make. Then ask who uses it.' },
    questionText: 'What is one thing you build or provide for a customer?',
    onDirty() {}, onSubmit() {},
  }));
  assert.match(html, /What is one thing you build or provide for a customer\?/);
  assert.doesNotMatch(html, /Ask the user|Then ask/);
});

function renderTool(name, current, saved, readOnly = true) {
  return renderToStaticMarkup(React.createElement(changes.SavedDiscovery.Provider, { value: saved },
    React.createElement(tools.ToolReadOnly.Provider, { value: readOnly },
      React.createElement(tools[name], { d: current, patch() {}, rows: { add() {}, edit() {}, remove() {} }, upsert() {} }))));
}

test('all seven tools highlight changed fields in View and Edit and clear on save or revert', () => {
  const cases = [
    ['BriefTool', d => { d.brief.offering = 'Assistant-applied wording'; }],
    ['IdeasTool', d => { d.ideas[0].reason = 'Updated reason'; }],
    ['SegmentsTool', d => { d.segments[0].ideaIds = []; }],
    ['EvidenceTool', d => { d.evidence[0].claim = 'Updated claim'; }],
    ['ScoreTool', d => { d.weights.fit = 30; d.scores[0].value = 2; }],
    ['ReviewTool', d => { d.reviews[0].notes = 'Updated check'; }],
    ['ReviewTool', d => { d.challenges.push({ id: 'challenge-new', segmentId: 'seg1', claim: 'New concern', problem: '', required: '', owner: '', severity: 'High', state: 'Open', resolution: '', evidenceIds: [] }); }],
    ['DecisionTool', d => { d.decisions[0].tier = 'B'; d.commitment.lead = 'New lead'; }],
  ];
  for (const [name, edit] of cases) {
    const saved = discoveryFixture(), current = structuredClone(saved);
    assert.doesNotMatch(renderTool(name, current, saved), /unsaved-field|changed-record/);
    edit(current);
    for (const mode of [true, false]) {
      assert.match(renderTool(name, current, saved, mode), /unsaved-field/, name);
      assert.match(renderTool(name, current, saved, mode), /Unsaved/, name);
      assert.doesNotMatch(renderTool(name, current, current, mode), /unsaved-field|changed-record/, `${name} after save`);
      assert.doesNotMatch(renderTool(name, saved, saved, mode), /unsaved-field|changed-record/, `${name} reverted`);
    }
  }
});

test('added records, deleted records and linked IDs are compared to the saved baseline', () => {
  const saved = discoveryFixture(), current = structuredClone(saved);
  current.ideas.push({ id: 'new', name: '', angle: '', reason: '', source: '' });
  assert.match(renderTool('IdeasTool', current, saved), /New · unsaved/);
  current.ideas = [];
  const removed = renderToStaticMarkup(React.createElement(changes.RemovedChanges, { saved, current, step: 2 }));
  assert.match(removed, /2 removals not saved/);
  assert.match(removed, /Freight finance/);
  assert.equal(changes.sameValue(['a', 'b'], ['b', 'a']), true);
  assert.equal(changes.sameValue('', 'cleared'), false);
  const blank = discoveryFixture(); blank.scores = []; blank.reviews = []; blank.decisions = [];
  for (const tool of ['ScoreTool', 'ReviewTool', 'DecisionTool']) {
    assert.doesNotMatch(renderTool(tool, blank, blank), /unsaved-field|changed-record/, `${tool} placeholder rows`);
  }
});

test('only the edited brief field is highlighted, including clearing an existing answer', () => {
  const saved = discoveryFixture(), current = structuredClone(saved);
  current.brief.offering = '';
  const html = renderTool('BriefTool', current, saved);
  assert.equal((html.match(/unsaved-field/g) || []).length, 1);
  assert.match(html, /Unsaved/);
  assert.doesNotMatch(renderTool('BriefTool', saved, saved), /unsaved-field/);
});

test('completed steps render view-only controls and disable saving and completing again', () => {
  for (let step = 1; step <= 7; step++) {
    const data = discoveryFixture(); data.completed = Array.from({ length: step }, (_, i) => i + 1);
    const html = renderToStaticMarkup(React.createElement(Workspace, {
      initial: { project: { id: 1, name: 'Test project' }, version: 1, data }, initialStep: step, notify() {},
    }));
    assert.match(html, /disabled=""[^>]*>Edit</);
    assert.match(html, /disabled=""[^>]*>Save draft</);
    assert.match(html, new RegExp(`disabled=""[^>]*>Step ${step} completed<`));
    assert.match(html, new RegExp(`>Reopen step ${step}</button>`));
    assert.match(html, /read-only-tool/);
    assert.doesNotMatch(html, /class="quiet field-assist"|<textarea|<select/);
  }
});