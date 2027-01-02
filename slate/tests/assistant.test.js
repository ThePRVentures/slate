import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { createServer as createHTTPServer } from 'node:http';

// Render-only component checks. No browser or browser-test dependency.
let vite, HumanTask;
before(async () => {
  vite = await createServer({ root: fileURLToPath(new URL('../', import.meta.url)), configFile: false,
    server: { middlewareMode: true, hmr: { server: createHTTPServer() } }, appType: 'custom' });
  ({ HumanTask } = await vite.ssrLoadModule('/src/human-task.jsx'));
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