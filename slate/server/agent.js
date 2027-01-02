import { randomUUID } from 'node:crypto';
import { LLMError } from './llm.js';
import { briefAgentDefinition } from '../shared/brief-agent.js';
import { createReActAgent, validateObservation } from './react-agent.js';
import { readAgentProject } from './agent-project.js';

const fail = (status, message) => { throw new LLMError(status, message); };
const text = (value, max) => typeof value === 'string' && value.length <= max;

// Reusable persistent interview runtime. Add a definition to the registry to
// reuse this memory/turn lifecycle for another tool without sharing its memory.
export function createAgentService({ db, llm, definitions = [briefAgentDefinition] }) {
  const registry = new Map(definitions.map(d => [d.id, d]));
  const locks = new Set();
  const master = createReActAgent({ llm });
  function definition(purpose, field) {
    const def = registry.get(purpose);
    if (!def || !Object.hasOwn(def.fields, field)) fail(400, 'Unknown interview purpose or field.');
    return def;
  }
  function contextCheck(context, def) {
    if (!context || typeof context !== 'object' || Array.isArray(context)) fail(400, 'Choose brief context for the interview.');
    for (const [k, v] of Object.entries(context)) if (!Object.hasOwn(def.fields, k) || !text(v, 4000)) fail(400, 'Invalid interview context.');
    if (JSON.stringify(context).length > 9000) fail(400, 'Selected context is too long. Include fewer brief answers (9,000 characters maximum).');
  }
  function owned(id, projectId, userId) {
    const row = db.prepare('SELECT * FROM agent_sessions WHERE id=? AND project_id=? AND user_id=?').get(id, projectId, userId);
    if (!row) fail(404, 'Interview not found.');
    return row;
  }
  function checkVersion(row, version) { if (row.version !== version) fail(409, 'Interview changed in another tab. Reload the interview before continuing.'); }
  function requireEditable(projectId, purpose) {
    if (purpose !== 'brief-field') return;
    const saved = db.prepare('SELECT data FROM discovery WHERE project_id=?').get(projectId);
    if (saved && JSON.parse(saved.data).completed?.includes(1)) fail(409, 'Step 1 is completed and read-only. Assist cannot change this brief.');
  }
  function snapshot(row) {
    if (!row) return null;
    const turns = db.prepare('SELECT id,request_id AS requestId,action,input,status,response,provider,observation,activity,created_at AS at FROM agent_turns WHERE session_id=? ORDER BY id').all(row.id)
      .map(t => ({ ...t, response: t.response ? JSON.parse(t.response) : null, observation: t.observation ? JSON.parse(t.observation) : null, activity: JSON.parse(t.activity) }));
    const last = turns.filter(t => t.status !== 'historical').at(-1);
    const latestDone = turns.filter(t => t.status === 'done').at(-1);
    const pendingTool = latestDone?.response?.tool || null;
    return {
      id: row.id, purpose: row.purpose, field: row.field, context: JSON.parse(row.context), memory: row.memory,
      suggestion: row.suggestion, version: row.version, updatedAt: row.updated_at,
      turns, pendingTool,
      state: locks.has(row.id) ? 'running' : last?.status === 'failed' || last?.status === 'pending' ? 'retry_required' : pendingTool ? 'waiting_for_human' : row.suggestion ? 'draft_ready' : 'ready',
    };
  }
  return {
    find(projectId, userId, purpose, field) {
      definition(purpose, field);
      return snapshot(db.prepare('SELECT * FROM agent_sessions WHERE project_id=? AND user_id=? AND purpose=? AND field=?').get(projectId, userId, purpose, field));
    },
    get(id, projectId, userId) { return snapshot(owned(id, projectId, userId)); },
    start(projectId, userId, { purpose, field, context }) {
      requireEditable(projectId, purpose);
      const def = definition(purpose, field); contextCheck(context, def);
      const existing = db.prepare('SELECT * FROM agent_sessions WHERE project_id=? AND user_id=? AND purpose=? AND field=?').get(projectId, userId, purpose, field);
      if (existing) return snapshot(existing); // Resume, never silently replace memory.
      const id = randomUUID();
      db.prepare('INSERT INTO agent_sessions(id,project_id,user_id,purpose,field,context) VALUES(?,?,?,?,?,?)').run(id, projectId, userId, purpose, field, JSON.stringify(context));
      return snapshot(owned(id, projectId, userId));
    },
    remove(id, projectId, userId, version) {
      const row = owned(id, projectId, userId); checkVersion(row, version);
      if (locks.has(id)) fail(409, 'An interview request is still running. Wait, then retry deletion.');
      db.prepare('DELETE FROM agent_sessions WHERE id=?').run(id);
    },
    context(id, projectId, userId, { version, context }) {
      const row = owned(id, projectId, userId); checkVersion(row, version);
      if (locks.has(id)) fail(409, 'An interview request is still running.');
      contextCheck(context, definition(row.purpose, row.field));
      // Old transcripts remain available to the user but not to the model after
      // a context reset; this prevents excluded context leaking via summaries.
      db.transaction(() => {
        db.prepare("UPDATE agent_turns SET status='historical' WHERE session_id=?").run(id);
        db.prepare("UPDATE agent_sessions SET context=?,memory='',suggestion='',version=version+1,updated_at=CURRENT_TIMESTAMP WHERE id=?").run(JSON.stringify(context), id);
      })();
      return snapshot(owned(id, projectId, userId));
    },
    apply(id, projectId, userId, { version, turnId, value }) {
      const row = owned(id, projectId, userId); checkVersion(row, version);
      requireEditable(projectId, row.purpose);
      if (locks.has(id)) fail(409, 'Wait for the interview response before applying.');
      if (db.prepare("SELECT id FROM agent_turns WHERE session_id=? AND status IN ('failed','pending') LIMIT 1").get(id)) fail(409, 'Resolve the pending or failed turn before applying a suggestion.');
      if (!text(value, 4000) || !value.trim() || !definition(row.purpose, row.field).validDraft(row.field, value)) fail(400, 'Invalid proposed field value.');
      const last = db.prepare("SELECT * FROM agent_turns WHERE session_id=? AND status='done' ORDER BY id DESC LIMIT 1").get(id);
      if (!last || last.id !== turnId || !JSON.parse(last.response).draft) fail(409, 'Generate a current suggestion before applying.');
      db.prepare('INSERT INTO agent_applications(session_id,turn_id,value) VALUES(?,?,?)').run(id, turnId, value);
      return { value }; // No project/discovery changes: caller still owns Save draft.
    },
    async turn(id, projectId, userId, { version, requestId, action, input = '', observation, context }, { signal, authorize }) {
      if (!['ask', 'answer', 'draft', 'observe'].includes(action) || !text(input, 2000) || (action === 'answer' && !input.trim()) || !/^[\w-]{16,80}$/.test(requestId || '')) fail(400, 'Invalid interview turn.');
      let row = owned(id, projectId, userId);
      requireEditable(projectId, row.purpose);
      const def = definition(row.purpose, row.field);
      if (context !== undefined) contextCheck(context, def);
      const prior = db.prepare('SELECT * FROM agent_turns WHERE session_id=? AND request_id=?').get(id, requestId);
      if (prior && (prior.input !== input || prior.action !== action || JSON.stringify(prior.observation ? JSON.parse(prior.observation) : null) !== JSON.stringify(observation ? { ...observation, provenance: 'user_supplied_unverified' } : null))) fail(409, 'This request ID was already used for a different answer.');
      if (prior?.status === 'done') return snapshot(row); // Idempotent retry after a lost response.
      if (prior?.status === 'historical') fail(409, 'Context changed. Start a new turn.');
      checkVersion(row, version);
      if (locks.has(id)) fail(409, 'An interview request is already running.');
      const unresolved = db.prepare("SELECT request_id FROM agent_turns WHERE session_id=? AND status IN ('failed','pending') ORDER BY id DESC LIMIT 1").get(id);
      if (unresolved && unresolved.request_id !== requestId) fail(409, 'Retry the saved failed turn, or refresh context to begin again.');
      const lastDone = db.prepare("SELECT response FROM agent_turns WHERE session_id=? AND status='done' ORDER BY id DESC LIMIT 1").get(id);
      const pendingTool = lastDone ? JSON.parse(lastDone.response).tool : null;
      let observed = null;
      if (action === 'observe') {
        if (!pendingTool) fail(409, 'No human task is waiting for a result.');
        observed = validateObservation(observation, pendingTool);
      } else if (observation !== undefined) fail(400, 'Observations require an observe action.');
      else if (pendingTool && action !== 'answer') fail(409, 'Complete or skip the pending human task before continuing.');
      if (!prior && db.prepare('SELECT COUNT(*) AS n FROM agent_turns WHERE session_id=?').get(id).n >= 100) fail(400, 'This interview has reached 100 turns. Start a new interview to continue.');
      locks.add(id);
      try {
        if (!prior) db.prepare('INSERT INTO agent_turns(session_id,request_id,action,input,observation) VALUES(?,?,?,?,?)').run(id, requestId, action, input, observed ? JSON.stringify(observed) : null);
        else db.prepare("UPDATE agent_turns SET status='pending' WHERE id=?").run(prior.id);
        // First attempt freezes the local canvas context for idempotent retries.
        if (!prior && context !== undefined) {
          db.prepare('UPDATE agent_sessions SET context=? WHERE id=?').run(JSON.stringify(context), id);
          row.context = JSON.stringify(context);
        }
        const events = [];
        const activity = event => {
          events.push({ ...event, at: new Date().toISOString() });
          db.prepare('UPDATE agent_turns SET activity=? WHERE session_id=? AND request_id=?').run(JSON.stringify(events), id, requestId);
        };
        const readProject = (section, offset) => {
          if (signal?.aborted) fail(499, 'Request cancelled.');
          authorize();
          return readAgentProject(db, projectId, section, offset);
        };
        const applicationContext = readProject('project', 0);
        activity({ kind: 'tool', text: 'Read current project details and current brief context automatically.', tool: 'project_context', input: { projectId, field: row.field }, result: { project: applicationContext, currentBrief: JSON.parse(row.context) } });
        if (observed) activity({ kind: 'observation', text: `Human result received · ${observed.outcome}`, tool: pendingTool.name, input: { taskId: pendingTool.id }, result: observed });
        const recent = db.prepare("SELECT action,input,response,observation FROM agent_turns WHERE session_id=? AND status='done' ORDER BY id DESC LIMIT 6").all(id).reverse();
        // Deterministic character budget; no silent truncation of chosen context.
        const history = [];
        let budget = 4500;
        for (const t of recent.reverse()) {
          const r = JSON.parse(t.response), item = { action: t.action, user: t.input, question: r.question, suggestion: r.draft, task: r.tool || null, observation: t.observation ? JSON.parse(t.observation) : null };
          const size = JSON.stringify(item).length;
          if (size > budget) break;
          history.unshift(item); budget -= size;
        }
        const payload = { purpose: row.purpose, field: row.field, context: JSON.parse(row.context), applicationContext,
          workingMemory: row.memory, recentTurns: history, action, answer: input, observation: observed, pendingTask: pendingTool || null };
        const result = await master.decide(payload, def, signal, { readProject, activity });
        if (signal?.aborted) fail(499, 'Interview request cancelled. Your answer was retained for retry.');
        authorize(); // Recheck session/account after the external call.
        requireEditable(projectId, row.purpose);
        row = owned(id, projectId, userId); checkVersion(row, version);
        const response = result.response;
        db.transaction(() => {
          db.prepare("UPDATE agent_turns SET status='done',response=?,provider=? WHERE session_id=? AND request_id=?").run(JSON.stringify(response), result.provider, id, requestId);
          db.prepare('UPDATE agent_sessions SET memory=?,suggestion=?,version=version+1,updated_at=CURRENT_TIMESTAMP WHERE id=?').run(response.memory, response.draft, id);
        })();
        locks.delete(id);
        return snapshot(owned(id, projectId, userId));
      } catch (error) {
        // Persist only controlled messages, never arbitrary provider errors or bodies.
        const text = error instanceof LLMError && error.message.length <= 500
          ? error.message : 'Generation failed unexpectedly. Retry your saved message; if it persists, ask an administrator to test the AI providers.';
        const turn = db.prepare('SELECT activity FROM agent_turns WHERE session_id=? AND request_id=?').get(id, requestId);
        if (turn) {
          const activity = JSON.parse(turn.activity);
          activity.push({ kind: 'error', text, at: new Date().toISOString() });
          db.prepare('UPDATE agent_turns SET activity=? WHERE session_id=? AND request_id=?').run(JSON.stringify(activity), id, requestId);
        }
        db.prepare("UPDATE agent_turns SET status='failed' WHERE session_id=? AND request_id=? AND status='pending'").run(id, requestId);
        throw error;
      } finally { locks.delete(id); }
    },
  };
}