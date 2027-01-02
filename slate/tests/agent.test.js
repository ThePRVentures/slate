import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openDatabase } from '../server/database.js';
import { createAgentService } from '../server/agent.js';
import { BRIEF_LABELS, briefAgentDefinition } from '../shared/brief-agent.js';
import { REACT_PROTOCOL } from '../server/react-agent.js';
import { readAgentProject } from '../server/agent-project.js';
import { briefContext } from '../shared/agent-context.js';
import { BRIEF_PROFILES } from '../shared/brief-profiles.js';
import { LLMError } from '../server/llm.js';

const response = (draft = '') => JSON.stringify({ question: draft ? '' : 'What do you deliver today?', draft, memory: 'User says implementation services. Buyer remains unknown.', missing: draft ? [] : ['Buyer not confirmed'] });
async function setup(path = ':memory:') {
  const db = await openDatabase(path, 'admin@test.example', 'Test password 123!');
  db.prepare("INSERT OR IGNORE INTO projects(id,name,created_by) VALUES(1,'One',1)").run();
  db.prepare("INSERT OR IGNORE INTO projects(id,name,created_by) VALUES(2,'Two',1)").run();
  db.prepare("INSERT OR IGNORE INTO users(id,name,email,password_hash,role) VALUES(2,'Member','member@test.example','unused','member')").run();
  return db;
}
test('interview persists memory, replays across providers, scopes by project/user/field, and applies only as a draft', async () => {
  const folder = mkdtempSync(join(tmpdir(), 'slate-agent-')), path = join(folder, 'db.sqlite');
  let db = await setup(path), calls = [];
  try {
    const llm = { processText: async (input, opts) => { calls.push({ input: JSON.parse(input), system: opts.system }); return { output: response(calls.length > 1 ? 'Implementation services.' : ''), provider: calls.length > 1 ? 'bookwitch' : 'notrack' }; } };
    let agent = createAgentService({ db, llm });
    let s = agent.start(1, 1, { purpose: 'brief-field', field: 'offering', context: { buyer: 'Finance teams' } });
    assert.equal(agent.start(1, 1, { purpose: 'brief-field', field: 'offering', context: {} }).id, s.id);
    const options = { authorize() {} };
    s = await agent.turn(s.id, 1, 1, { version: s.version, requestId: 'first-request-1234', action: 'ask' }, options);
    assert.equal(s.version, 2); assert.ok(s.memory.includes('implementation'));
    assert.equal(agent.find(1, 2, 'brief-field', 'offering'), null);
    assert.equal(agent.find(2, 1, 'brief-field', 'offering'), null);
    assert.equal(agent.find(1, 1, 'brief-field', 'buyer'), null);
    assert.throws(() => agent.get(s.id, 1, 2), /not found/);
    db.close(); db = await setup(path); agent = createAgentService({ db, llm });
    s = agent.get(s.id, 1, 1); assert.equal(s.turns.length, 1);
    s = await agent.turn(s.id, 1, 1, { version: s.version, requestId: 'second-request-123', action: 'answer', input: 'Actually software and implementation.' }, options);
    assert.equal(calls[1].input.context.buyer, 'Finance teams'); assert.equal(calls[1].input.recentTurns.length, 1);
    assert.ok(calls[1].input.workingMemory); assert.equal(s.turns[1].provider, 'bookwitch');
    const again = await agent.turn(s.id, 1, 1, { version: 2, requestId: 'second-request-123', action: 'answer', input: 'Actually software and implementation.' }, options);
    assert.equal(again.version, s.version); assert.equal(calls.length, 2);
    agent.apply(s.id, 1, 1, { version: s.version, turnId: s.turns.at(-1).id, value: 'Human-reviewed wording' });
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM discovery').get().n, 0);
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM agent_applications').get().n, 1);
    s = agent.context(s.id, 1, 1, { version: s.version, context: {} });
    assert.equal(s.memory, ''); assert.equal(s.suggestion, ''); assert.equal(s.turns[0].status, 'historical');
    await agent.turn(s.id, 1, 1, { version: s.version, requestId: 'third-request-1234', action: 'ask' }, options);
    assert.deepEqual(calls[2].input.context, {}); assert.equal(calls[2].input.recentTurns.length, 0);
    db.prepare('DELETE FROM projects WHERE id=1').run();
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM agent_turns').get().n, 0);
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM agent_applications').get().n, 0);
  } finally { if (db.open) db.close(); rmSync(folder, { recursive: true }); }
});

test('invalid responses and authorization loss retain answers; retries are idempotent and stale edits rejected', async () => {
  const db = await setup();
  let output = 'not JSON';
  const agent = createAgentService({ db, llm: { processText: async () => ({ output, provider: 'mock' }) } });
  try {
    let s = agent.start(1, 1, { purpose: 'brief-field', field: 'offering', context: {} });
    const turn = { version: 1, requestId: 'request-to-retry-123', action: 'answer', input: 'Actual capability' };
    await assert.rejects(agent.turn(s.id, 1, 1, turn, { authorize() {} }), e => e.status === 502);
    s = agent.get(s.id, 1, 1); assert.equal(s.version, 1); assert.equal(s.turns[0].input, 'Actual capability'); assert.equal(s.turns[0].status, 'failed');
    output = response('Draft');
    await assert.rejects(agent.turn(s.id, 1, 1, turn, { authorize() { throw new Error('Session revoked'); } }), /revoked/);
    s = await agent.turn(s.id, 1, 1, turn, { authorize() {} });
    assert.equal(s.turns.length, 1);
    await assert.rejects(agent.turn(s.id, 1, 1, { ...turn, requestId: 'stale-request-1234' }, { authorize() {} }), e => e.status === 409);
    assert.throws(() => agent.remove(s.id, 1, 1, 1), /changed/);
    agent.remove(s.id, 1, 1, s.version);
    assert.equal(agent.find(1, 1, 'brief-field', 'offering'), null);
  } finally { db.close(); }
});

test('follow-up questions with null tools and fenced JSON resume vague answers without losing memory', async () => {
  const db = await setup();
  let output = JSON.stringify({ question: 'Which specific tech problem do you solve?', draft: '', memory: 'User sells technology pain-point solutions; specific offering unknown.', missing: ['Specific problem'], tool: null });
  const agent = createAgentService({ db, llm: { processText: async () => ({ provider: 'mock', output }) } });
  try {
    let s = agent.start(1, 1, { purpose: 'brief-field', field: 'offering', context: {} });
    s = await agent.turn(s.id, 1, 1, { version: 1, requestId: 'null-question-1234', action: 'answer', input: 'we are selling pain point solutinos in tech' }, { authorize() {} });
    assert.equal(s.state, 'waiting_for_human');
    assert.equal(s.pendingTool.name, 'ask_user');
    assert.equal(s.pendingTool.instructions, s.turns[0].response.question);
    output = '```json\n' + JSON.stringify({ question: '', draft: '', memory: 'User mentioned a workflow problem.', missing: [], tool: { name: 'ask_user', title: 'Clarify workflow', instructions: 'Which workflow?', expected: 'One example' } }) + '\n```';
    s = await agent.turn(s.id, 1, 1, { version: s.version, requestId: 'fenced-question-123', action: 'answer', input: 'A workflow problem' }, { authorize() {} });
    assert.equal(s.state, 'waiting_for_human');
    assert.equal(s.pendingTool.query, ''); assert.equal(s.pendingTool.url, '');
    assert.equal(s.turns.length, 2);
    output = 'Here is some prose ' + response('Draft');
    await assert.rejects(agent.turn(s.id, 1, 1, { version: s.version, requestId: 'reject-prose-12345', action: 'answer', input: 'Keep this' }, { authorize() {} }), /invalid JSON/);
    const failed = agent.get(s.id, 1, 1);
    assert.match(failed.turns.at(-1).activity.at(-1).text, /invalid JSON/);
    assert.equal(failed.memory, s.memory);
  } finally { db.close(); }
});

test('failure reasons survive resume, unknown errors are sanitized, and retries keep one saved message', async () => {
  const db = await setup(); let failure = new LLMError(503, 'LLM providers are unavailable or cooling down. Please try again later.');
  const agent = createAgentService({ db, llm: { processText: async () => { if (failure) throw failure; return { provider: 'mock', output: response() }; } } });
  try {
    const s = agent.start(1, 1, { purpose: 'brief-field', field: 'offering', context: {} });
    const turn = { version: 1, requestId: 'saved-failure-1234', action: 'answer', input: 'Keep my answer' };
    await assert.rejects(agent.turn(s.id, 1, 1, turn, { authorize() {} }), /cooling down/);
    assert.match(agent.get(s.id, 1, 1).turns[0].activity.at(-1).text, /cooling down/);
    failure = new Error('secret upstream response');
    await assert.rejects(agent.turn(s.id, 1, 1, turn, { authorize() {} }));
    assert.ok(!JSON.stringify(agent.get(s.id, 1, 1)).includes('secret upstream response'));
    failure = null;
    const resumed = await agent.turn(s.id, 1, 1, turn, { authorize() {} });
    assert.equal(resumed.turns.length, 1);
    assert.equal(resumed.state, 'waiting_for_human');
    assert.ok(!resumed.turns[0].activity.some(e => e.kind === 'error'));
  } finally { db.close(); }
});

test('all eleven brief sections have distinct prompts, questions and isolated resumable interviews', async () => {
  const fields = Object.keys(BRIEF_LABELS);
  assert.deepEqual(Object.keys(BRIEF_PROFILES), fields);
  assert.equal(new Set(fields.map(f => BRIEF_PROFILES[f].opening)).size, 11);
  assert.equal(new Set(fields.map(f => BRIEF_PROFILES[f].analyze)).size, 11);
  const db = await setup(), calls = [];
  const agent = createAgentService({ db, llm: { processText: async (input, options) => {
    const payload = JSON.parse(input); calls.push({ payload, ...options });
    return { provider: 'mock', output: JSON.stringify({ question: BRIEF_PROFILES[payload.field].opening, draft: '', memory: `Private ${payload.field} interview`, missing: [], tool: null }) };
  } } });
  try {
    const ids = new Set();
    for (const field of fields) {
      const s = agent.start(1, 1, { purpose: 'brief-field', field, context: { offering: 'Workflow automation' } });
      ids.add(s.id);
      const result = await agent.turn(s.id, 1, 1, { version: 1, requestId: `section-${field}-request-123`, action: 'ask' }, { authorize() {} });
      const call = calls.at(-1), profile = BRIEF_PROFILES[field];
      assert.ok(call.system.includes(`Brief specialist: ${field}`));
      for (const value of Object.values(profile)) assert.ok(call.system.includes(value));
      assert.ok(call.system.length <= 4000, `${field} exceeds provider instruction limit`);
      assert.equal(call.payload.workingMemory, '');
      assert.deepEqual(call.payload.recentTurns, []);
      assert.equal(result.pendingTool.instructions, profile.opening);
    }
    assert.equal(ids.size, 11);
    for (const field of fields) {
      const resumed = agent.start(1, 1, { purpose: 'brief-field', field, context: {} });
      assert.equal(resumed.memory, `Private ${field} interview`);
      assert.equal(resumed.turns.length, 1);
      assert.equal(agent.find(1, 2, 'brief-field', field), null);
    }
  } finally { db.close(); }
});

test('question tasks use the direct question rather than instructions for another assistant', async () => {
  const db = await setup();
  const question = 'What is one thing you build for a customer?';
  const agent = createAgentService({ db, llm: { processText: async () => ({ provider: 'mock', output: JSON.stringify({
    question, draft: '', memory: '', missing: [], message: 'For example: a dashboard showing daily sales.',
    tool: { name: 'ask_user', title: 'Tell me what you make', instructions: 'Ask the user to name a deliverable. Then ask who uses it.', expected: 'One example' },
  }) }) } });
  try {
    const s = agent.start(1, 1, { purpose: 'brief-field', field: 'offering', context: {} });
    const result = await agent.turn(s.id, 1, 1, { version: 1, requestId: 'direct-question-123', action: 'ask' }, { authorize() {} });
    assert.equal(result.pendingTool.instructions, question);
    assert.equal(result.turns[0].response.question, question);
    assert.match(result.turns[0].response.message, /^For example:/);
  } finally { db.close(); }
});

test('question task metadata may be absent without rejecting the user answer', async () => {
  const db = await setup();
  try {
    const agent = createAgentService({ db, llm: { processText: async () => ({ provider: 'mock', output: JSON.stringify({
      question: 'Which decision does the report help your client make?', draft: '', memory: 'User calls the report Compenx.', missing: [],
      tool: { name: 'ask_user', title: null, expected: '', instructions: null, query: null, url: null },
    }) }) } });
    const s = agent.start(1, 1, { purpose: 'brief-field', field: 'offering', context: {} });
    const result = await agent.turn(s.id, 1, 1, { version: 1, requestId: 'optional-task-1234', action: 'answer', input: 'name is compenx, clients base their decision on this' }, { authorize() {} });
    assert.equal(result.state, 'waiting_for_human');
    assert.equal(result.pendingTool.instructions, result.turns[0].response.question);
    assert.equal(result.pendingTool.url, '');
    assert.equal(result.turns.length, 1);
  } finally { db.close(); }
});

test('malformed next task is corrected once using the same saved observation', async () => {
  const db = await setup(), prompts = [];
  try {
    const agent = createAgentService({ db, llm: { processText: async input => {
      const p = JSON.parse(input); prompts.push(p);
      return { provider: 'mock', output: JSON.stringify({ question: 'Which decision does it support?', draft: '', memory: 'Report is called Compenx.', missing: [],
        tool: p.observation && !p.formatCorrection ? { name: 'ask_user', title: 'x'.repeat(121), instructions: 'Which decision?', expected: 'An example' } : null,
      }) };
    } } });
    let s = agent.start(1, 1, { purpose: 'brief-field', field: 'offering', context: {} });
    s = await agent.turn(s.id, 1, 1, { version: 1, requestId: 'question-start-123', action: 'ask' }, { authorize() {} });
    const observation = { taskId: s.pendingTool.id, outcome: 'completed', text: 'name is compenx, clients base their decision on this', sourceUrl: '', sourceTitle: '', observedDate: '' };
    const turn = { version: s.version, requestId: 'question-answer-123', action: 'observe', observation };
    s = await agent.turn(s.id, 1, 1, turn, { authorize() {} });
    assert.equal(prompts.length, 3);
    assert.match(prompts.at(-1).formatCorrection, /title/);
    assert.equal(prompts.at(-1).observation.text, observation.text);
    assert.equal(s.turns.length, 2);
    assert.ok(s.turns.at(-1).activity.some(e => e.text.includes('fixing the format')));
    assert.equal(s.state, 'waiting_for_human');
    await agent.turn(s.id, 1, 1, turn, { authorize() {} });
    assert.equal(prompts.length, 3);
  } finally { db.close(); }
});

test('task-format repair is bounded and does not relax unsupported-action validation', async () => {
  const db = await setup(); let calls = 0, unsupported = false;
  try {
    const agent = createAgentService({ db, llm: { processText: async () => {
      calls++;
      return { provider: 'mock', output: JSON.stringify({ question: 'Which decision?', draft: '', memory: '', missing: [],
        tool: { name: unsupported ? 'shell' : 'ask_user', title: 42, instructions: 'Which decision?', expected: 'An answer' },
      }) };
    } } });
    const s = agent.start(1, 1, { purpose: 'brief-field', field: 'offering', context: {} });
    const turn = { version: 1, requestId: 'bounded-task-1234', action: 'answer', input: 'Keep this answer' };
    await assert.rejects(agent.turn(s.id, 1, 1, turn, { authorize() {} }), /could not format/);
    assert.equal(calls, 2);
    assert.equal(agent.get(s.id, 1, 1).turns[0].input, turn.input);
    unsupported = true; calls = 0;
    await assert.rejects(agent.turn(s.id, 1, 1, turn, { authorize() {} }), /cannot use/);
    assert.equal(calls, 1);
  } finally { db.close(); }
});

test('definitions cover all brief fields and date/context validation is strict', async () => {
  assert.equal(Object.keys(BRIEF_LABELS).length, 11);
  for (const field of Object.keys(BRIEF_LABELS)) assert.ok((REACT_PROTOCOL + briefAgentDefinition.instructions(field)).length < 4000);
  assert.equal(briefAgentDefinition.validDraft('reviewDate', '2027-02-30'), false);
  assert.equal(briefAgentDefinition.validDraft('reviewDate', '2027-01-01'), true);
  const db = await setup();
  try {
    const agent = createAgentService({ db, llm: {} });
    assert.throws(() => agent.start(1, 1, { purpose: 'arbitrary', field: 'offering', context: {} }), /Unknown/);
    assert.throws(() => agent.start(1, 1, { purpose: 'brief-field', field: 'offering', context: { rogue: 'x' } }), /Invalid/);
    assert.throws(() => agent.start(1, 1, { purpose: 'brief-field', field: 'offering', context: { offering: 'x'.repeat(4000), buyer: 'x'.repeat(4000), goal: 'x'.repeat(4000) } }), /too long/);
  } finally { db.close(); }
});

test('ReAct loop persists its interrupt, accepts human evidence, retries without duplication and resumes', async () => {
  const folder = mkdtempSync(join(tmpdir(), 'slate-react-')), path = join(folder, 'db.sqlite');
  let db = await setup(path), failNext = false;
  const prompts = [];
  const llm = { processText: async input => {
    const p = JSON.parse(input); prompts.push(p);
    if (failNext) throw new Error('Provider unavailable');
    const tool = !p.observation ? { name: 'search_web', title: 'Find a source', instructions: 'Search for a relevant public case study.', expected: 'A short excerpt, source URL and date.', query: 'invoice matching case study', url: '' } : null;
    return { provider: 'mock', output: JSON.stringify({ question: '', draft: tool ? '' : 'Based on the supplied case: invoice matching.', memory: 'User-supplied case remains unverified.', missing: [], message: tool ? 'We need a source before drafting.' : 'Using the excerpt you provided.', tool }) };
  } };
  try {
    let engine = createAgentService({ db, llm });
    let s = engine.start(1, 1, { purpose: 'brief-field', field: 'offering', context: {} });
    s = await engine.turn(s.id, 1, 1, { version: 1, requestId: 'react-start-request', action: 'ask' }, { authorize() {} });
    assert.equal(s.state, 'waiting_for_human'); assert.equal(s.pendingTool.name, 'search_web'); assert.equal(prompts.length, 1);
    await assert.rejects(engine.turn(s.id, 1, 1, { version: s.version, requestId: 'cannot-bypass-tool', action: 'draft' }, { authorize() {} }), e => e.status === 409);
    db.close(); db = await setup(path); engine = createAgentService({ db, llm });
    const restored = engine.get(s.id, 1, 1); assert.deepEqual(restored.pendingTool, s.pendingTool);
    const observation = { taskId: s.pendingTool.id, outcome: 'completed', text: 'Case describes matching invoices.', sourceUrl: 'https://example.com/case', sourceTitle: 'Case study', observedDate: '2027-01-01' };
    const turn = { version: s.version, requestId: 'react-observe-request', action: 'observe', observation };
    await assert.rejects(engine.turn(s.id, 1, 1, { ...turn, observation: { ...observation, taskId: 'wrong' } }, { authorize() {} }), e => e.status === 400);
    await assert.rejects(engine.turn(s.id, 1, 1, { ...turn, observation: { ...observation, sourceUrl: '' } }, { authorize() {} }), e => e.status === 400);
    failNext = true;
    await assert.rejects(engine.turn(s.id, 1, 1, turn, { authorize() {} }), /unavailable/);
    const failed = engine.get(s.id, 1, 1); assert.equal(failed.state, 'retry_required'); assert.equal(failed.turns.at(-1).observation.text, observation.text);
    failNext = false;
    s = await engine.turn(s.id, 1, 1, turn, { authorize() {} });
    assert.equal(s.state, 'draft_ready'); assert.equal(s.pendingTool, null); assert.equal(s.turns.length, 2);
    assert.equal(prompts.at(-1).observation.provenance, 'user_supplied_unverified');
    const count = prompts.length;
    await engine.turn(s.id, 1, 1, turn, { authorize() {} }); assert.equal(prompts.length, count);
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM discovery').get().n, 0);
  } finally { if (db.open) db.close(); rmSync(folder, { recursive: true }); }
});

test('master rejects unsupported tools and invented references, and preserves a skipped observation', async () => {
  const db = await setup();
  let tool = { name: 'shell', title: 'Bad task', instructions: 'Run code', expected: 'Output', query: '', url: '' }, prompt;
  const engine = createAgentService({ db, llm: { processText: async input => {
    prompt = JSON.parse(input);
    return { provider: 'mock', output: JSON.stringify({ question: '', draft: tool ? '' : 'No confirmed evidence available.', memory: 'Source inaccessible.', missing: ['Needs evidence'], message: 'We need information.', tool }) };
  } } });
  try {
    let s = engine.start(1, 1, { purpose: 'brief-field', field: 'sources', context: {} });
    const request = { version: 1, requestId: 'unsupported-tool-123', action: 'ask' };
    await assert.rejects(engine.turn(s.id, 1, 1, request, { authorize() {} }), e => e.status === 502);
    tool = { ...tool, name: 'inspect_page', url: 'https://invented.example/page' };
    await assert.rejects(engine.turn(s.id, 1, 1, request, { authorize() {} }), /not supplied/);
    tool = { ...tool, name: 'read_document', url: '' };
    s = await engine.turn(s.id, 1, 1, request, { authorize() {} });
    const id = s.pendingTool.id; tool = null;
    s = await engine.turn(s.id, 1, 1, { version: s.version, requestId: 'skip-tool-request-123', action: 'observe', observation: { taskId: id, outcome: 'inaccessible', text: 'I do not have permission to open it.', sourceUrl: '', sourceTitle: '', observedDate: '' } }, { authorize() {} });
    assert.equal(prompt.observation.outcome, 'inaccessible'); assert.equal(s.state, 'draft_ready');
  } finally { db.close(); }
});

test('automatic application reads continue the loop with scoped data, current edits and persisted activity', async () => {
  const db = await setup(), calls = [];
  const agent = createAgentService({ db, llm: { processText: async input => {
    const p = JSON.parse(input); calls.push(p);
    const tool = calls.length === 1 ? { name: 'read_project', section: 'brief', offset: 0 } : calls.length === 2 ? { name: 'read_project', section: 'ideas', offset: 0 } : null;
    return { provider: 'mock', output: JSON.stringify({ question: '', draft: tool ? '' : 'Current local offering.', memory: 'User is editing the offering.', assumptions: ['Current edits describe current delivery.'], missing: ['Delivery capacity is not confirmed.'], message: tool ? 'Checking the saved project records.' : 'The current local edit takes precedence.', tool }) };
  } } });
  try {
    db.prepare('INSERT INTO discovery(project_id,data) VALUES(?,?)').run(1, JSON.stringify({ brief: { offering: 'Saved offering' }, ideas: [{ name: 'Finance' }] }));
    db.prepare('INSERT INTO discovery(project_id,data) VALUES(?,?)').run(2, JSON.stringify({ brief: { offering: 'Other project secret' } }));
    let s = agent.start(1, 1, { purpose: 'brief-field', field: 'offering', context: {} });
    s = await agent.turn(s.id, 1, 1, { version: s.version, requestId: 'automatic-context-123', action: 'answer', input: 'Use my current edits', context: { offering: 'Current local offering.' } }, { authorize() {} });
    assert.equal(calls.length, 3);
    assert.equal(calls[0].context.offering, 'Current local offering.');
    assert.equal(JSON.parse(calls[0].applicationContext.content).name, 'One');
    assert.equal(calls[2].toolResults.length, 2);
    assert.match(calls[1].toolResults[0].content, /Saved offering/);
    assert.ok(!JSON.stringify(calls).includes('Other project secret'));
    assert.ok(!JSON.stringify(calls).includes('password_hash'));
    assert.equal(s.context.offering, 'Current local offering.');
    assert.equal(s.turns[0].activity.filter(e => e.kind === 'tool').length, 3);
    const trace = s.turns[0].activity;
    assert.deepEqual(trace.find(e => e.tool === 'read_project').input, { section: 'brief', offset: 0 });
    assert.equal(trace.find(e => e.tool === 'read_project').result.content, calls[1].toolResults[0].content);
    assert.equal(trace.find(e => e.tool === 'project_context').result.currentBrief.offering, 'Current local offering.');
    assert.deepEqual(trace.find(e => e.kind === 'assumptions').items, ['Current edits describe current delivery.']);
    assert.deepEqual(s.turns[0].response.assumptions, ['Current edits describe current delivery.']);
    assert.ok(!JSON.stringify(trace).includes('Other project secret'));
    assert.ok(!JSON.stringify(trace).includes('password_hash'));
    assert.deepEqual(agent.get(s.id, 1, 1).turns[0].activity, s.turns[0].activity);
    assert.equal(s.state, 'draft_ready');
    assert.throws(() => readAgentProject(db, 1, 'users'), e => e.status === 400);
    assert.throws(() => readAgentProject(db, 1, 'brief', -1), e => e.status === 400);
    assert.throws(() => readAgentProject(db, 999, 'project'), e => e.status === 404);
    assert.equal(JSON.parse(db.prepare('SELECT data FROM discovery WHERE project_id=1').get().data).brief.offering, 'Saved offering');
  } finally { db.close(); }
});

test('malformed assumptions are rejected without losing the submitted message', async () => {
  const db = await setup();
  try {
    const agent = createAgentService({ db, llm: { processText: async () => ({ provider: 'mock', output: JSON.stringify({ ...JSON.parse(response('Draft')), assumptions: ['x'.repeat(201)] }) }) } });
    const s = agent.start(1, 1, { purpose: 'brief-field', field: 'offering', context: {} });
    await assert.rejects(agent.turn(s.id, 1, 1, { version: 1, requestId: 'bad-assumptions-123', action: 'answer', input: 'Keep this message' }, { authorize() {} }), e => e.status === 502);
    const saved = agent.get(s.id, 1, 1);
    assert.equal(saved.turns[0].input, 'Keep this message');
    assert.equal(saved.turns[0].status, 'failed');
  } finally { db.close(); }
});

test('navigation composes independent editor and assistant guards without losing either', async () => {
  const { registerNavigationGuard, allowNavigation } = await import('../src/navigation.js');
  const calls = [];
  const removeEditor = registerNavigationGuard(() => { calls.push('editor'); return true; });
  const removeAssistant = registerNavigationGuard(() => { calls.push('assistant'); return false; });
  try {
    assert.equal(await allowNavigation(), false); assert.deepEqual(calls, ['assistant']);
    removeAssistant(); calls.length = 0;
    assert.equal(await allowNavigation(), true); assert.deepEqual(calls, ['editor']);
  } finally { removeEditor(); removeAssistant(); }
  assert.equal(await allowNavigation(), true);
});

test('application reads are paged, repeated reads stop, and authorization is checked before each read', async () => {
  const db = await setup(); let calls = 0, checks = 0;
  const llm = { processText: async () => {
    calls++;
    return { provider: 'mock', output: JSON.stringify({ question: '', draft: '', memory: '', missing: [], message: 'Checking brief.', tool: { name: 'read_project', section: 'brief', offset: 0 } }) };
  } };
  try {
    db.prepare('INSERT INTO discovery(project_id,data) VALUES(?,?)').run(1, JSON.stringify({ brief: { offering: 'x'.repeat(6000) } }));
    const first = readAgentProject(db, 1, 'brief'), next = readAgentProject(db, 1, 'brief', first.nextOffset);
    assert.equal(first.content.length, 4500); assert.equal(next.nextOffset, null);
    assert.equal(JSON.parse(first.content + next.content).offering.length, 6000);
    const agent = createAgentService({ db, llm });
    const s = agent.start(1, 1, { purpose: 'brief-field', field: 'offering', context: {} });
    const turn = { version: 1, requestId: 'repeated-read-1234', action: 'ask' };
    await assert.rejects(agent.turn(s.id, 1, 1, turn, { authorize() {} }), /repeated a read/);
    assert.equal(calls, 2); assert.equal(agent.get(s.id, 1, 1).state, 'retry_required');
    calls = 0;
    await assert.rejects(agent.turn(s.id, 1, 1, turn, { authorize() { if (++checks === 2) throw new Error('Access revoked'); } }), /Access revoked/);
    assert.equal(calls, 1);
  } finally { db.close(); }
});

test('pending human research accepts a conversational clarification without a result form', async () => {
  const db = await setup(); let count = 0, last;
  const agent = createAgentService({ db, llm: { processText: async input => {
    last = JSON.parse(input);
    return { provider: 'mock', output: JSON.stringify({ question: '', draft: '', memory: 'User cannot access the source.', missing: [], message: count++ ? 'We can use a different source.' : 'Please check this document.', tool: count === 1 ? { name: 'read_document', title: 'Check the case', instructions: 'Read the case document.', expected: 'A relevant excerpt.', query: '', url: '' } : null }) };
  } } });
  try {
    let s = agent.start(1, 1, { purpose: 'brief-field', field: 'sources', context: {} });
    s = await agent.turn(s.id, 1, 1, { version: 1, requestId: 'chat-research-1234', action: 'ask' }, { authorize() {} });
    s = await agent.turn(s.id, 1, 1, { version: s.version, requestId: 'chat-clarify-12345', action: 'answer', input: 'I cannot access it. Can you suggest another approach?' }, { authorize() {} });
    assert.match(last.answer, /cannot access/); assert.equal(last.pendingTask.name, 'read_document');
    assert.equal(last.observation, null); assert.equal(s.pendingTool, null); assert.equal(s.state, 'ready');
  } finally { db.close(); }
});

test('automatic brief context stays bounded with JSON-escaped text and prioritizes the focused field', () => {
  const brief = Object.fromEntries(Object.keys(BRIEF_LABELS).map(k => [k, '\u0001'.repeat(4000)]));
  brief.offering = 'Current offering';
  const context = briefContext(brief, 'offering');
  assert.equal(context.offering, brief.offering);
  assert.ok(JSON.stringify(context).length <= 9000);
  assert.ok(Object.values(context).every(v => v.length <= 4000));
});

test('completed brief blocks new Assist chats, existing turns and applying suggestions', async () => {
  const db = await setup(); let calls = 0;
  const engine = createAgentService({ db, llm: { processText: async () => { calls++; return { provider: 'mock', output: response('Offering') }; } } });
  try {
    const s = engine.start(1, 1, { purpose: 'brief-field', field: 'offering', context: {} });
    db.prepare('INSERT INTO discovery(project_id,data) VALUES(?,?)').run(1, JSON.stringify({ completed: [1] }));
    assert.throws(() => engine.start(1, 1, { purpose: 'brief-field', field: 'buyer', context: {} }), /read-only/);
    await assert.rejects(engine.turn(s.id, 1, 1, { version: 1, requestId: 'locked-step-turn-123', action: 'ask' }, { authorize() {} }), /read-only/);
    assert.throws(() => engine.apply(s.id, 1, 1, { version: 1, turnId: 1, value: 'Change' }), /read-only/);
    assert.equal(calls, 0);
    assert.equal(engine.get(s.id, 1, 1).id, s.id);
  } finally { db.close(); }
});

test('concurrent turns and deletion are blocked; cancelled generation retains one retryable answer', async () => {
  const db = await setup();
  let finish;
  const agent = createAgentService({ db, llm: { processText: () => new Promise(resolve => { finish = resolve; }) } });
  try {
    const s = agent.start(1, 1, { purpose: 'brief-field', field: 'offering', context: {} });
    const controller = new AbortController();
    const body = { version: 1, requestId: 'parallel-request-123', action: 'answer', input: 'My answer' };
    const first = agent.turn(s.id, 1, 1, body, { signal: controller.signal, authorize() {} });
    await assert.rejects(agent.turn(s.id, 1, 1, body, { authorize() {} }), e => e.status === 409);
    assert.throws(() => agent.remove(s.id, 1, 1, 1), /running/);
    controller.abort(); finish({ provider: 'mock', output: response('Do not apply cancelled answer') });
    await assert.rejects(first, e => e.status === 499);
    const saved = agent.get(s.id, 1, 1);
    assert.equal(saved.version, 1); assert.equal(saved.turns.length, 1); assert.equal(saved.turns[0].status, 'failed');
    assert.equal(saved.suggestion, '');
  } finally { db.close(); }
});