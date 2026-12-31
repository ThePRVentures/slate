/* Pure workflow state and validation. Browser + Node; no third-party dependencies. */
(function (root, factory) {
  const model = typeof module === 'object' && module.exports ? require('./artifact-model.js') : root.ArtifactModel;
  const execution = typeof module === 'object' && module.exports ? require('./execution-core.js') : root.ExecutionCore;
  const api = factory(model,execution);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.WorkflowCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M,X) {
  'use strict';
  const clone = value => JSON.parse(JSON.stringify(value));
  const now = () => new Date().toISOString();
  const key = slug => `workflow-lab:v1:${slug}`;
  const blankStep = () => ({ fields: {}, rows: [], notes: '', rationale: '', decision: '', checked: false, status: 'not-started', revision: 0, artifact: null, tool: M.empty(), manual: X.blank() });
  function createState(flow) {
    return { schema: 1, slug: flow.slug, current: 1, updatedAt: now(), incoming: null,
      steps: flow.steps.map(blankStep), history: [], published: null };
  }
  function validateState(flow, state) {
    if (!state || state.schema !== 1 || state.slug !== flow.slug || !Array.isArray(state.steps) || state.steps.length !== 7 || !Array.isArray(state.history)) return false;
    if (!Number.isInteger(state.current) || state.current < 1 || state.current > 7) return false;
    function artifactValid(a, depth=0) {
      if (!a) return true;
      if (!M.valid(a.tool)) return false;
      if (!X.valid(a.manual)) return false;
      if (depth > 32 || typeof a !== 'object' || typeof a.title !== 'string' || !a.fields ||
          typeof a.fields !== 'object' || Array.isArray(a.fields) || !Object.values(a.fields).every(v => typeof v === 'string') ||
          !Array.isArray(a.columns) || !a.columns.every(v => typeof v === 'string') || !Array.isArray(a.rows) ||
          !a.rows.every(r => Array.isArray(r) && r.length === a.columns.length && r.every(v => typeof v === 'string'))) return false;
      if (a.lineage && (!Array.isArray(a.lineage) || !a.lineage.every(l => l && typeof l.title === 'string'))) return false;
      if (a.bundle && (!Array.isArray(a.bundle) || !a.bundle.every(b => artifactValid(b,depth+1)))) return false;
      return !a.inputSnapshot || artifactValid(a.inputSnapshot,depth+1);
    }
    if (!artifactValid(state.incoming) || !state.history.every(h => h && typeof h.at === 'string' && typeof h.event === 'string' && typeof h.detail === 'string' && artifactValid(h.artifact))) return false;
    return state.steps.every((s, i) => s && s.fields && typeof s.fields === 'object' && !Array.isArray(s.fields) &&
      Object.values(s.fields).every(v => typeof v === 'string') && Array.isArray(s.rows) &&
      s.rows.every(r => Array.isArray(r) && r.length === flow.steps[i].columns.length && r.every(v => typeof v === 'string')) &&
      ['not-started', 'draft', 'approved', 'stale', 'hold'].includes(s.status) &&
      ['notes', 'rationale', 'decision'].every(k => typeof s[k] === 'string') && typeof s.checked === 'boolean' &&
      Number.isInteger(s.revision) && s.revision >= 0 && M.valid(s.tool) && X.valid(s.manual) && artifactValid(s.artifact) &&
      (s.status !== 'approved' || (s.artifact && forward(s.decision))));
  }
  function log(state, event, detail) {
    state.updatedAt = now();
    state.history.unshift({ at: state.updatedAt, event, detail });
  }
  function invalidate(state, from) {
    for (let i = from; i < state.steps.length; i++) {
      if (state.steps[i].status === 'approved') state.steps[i].status = 'stale';
    }
    state.published = null;
  }
  function saveStep(flow, state, index, patch) {
    const s = state.steps[index];
    if ('tool' in patch && !M.valid(patch.tool)) throw new Error('The design or scenario data is invalid.');
    if ('manual' in patch && !X.valid(patch.manual)) throw new Error('The manual work record is invalid.');
    const changed = ['fields', 'rows', 'notes', 'rationale', 'decision', 'checked', 'tool', 'manual'].some(k => k in patch && JSON.stringify(s[k]) !== JSON.stringify(patch[k]));
    if (!changed) return false;
    if (s.artifact && s.status === 'approved') log(state, 'Approval superseded', `Step ${index+1}: revision ${s.revision}; previous output retained until reapproval.`);
    const recordsChanged = 'rows' in patch && JSON.stringify(s.rows)!==JSON.stringify(patch.rows);
    Object.assign(s, clone(patch));
    if (recordsChanged && s.tool) s.tool.checks = {};
    s.status = 'draft';
    invalidate(state, index+1);
    log(state, 'Draft saved', `Step ${index+1}: ${flow.steps[index].title}. Later approvals require a fresh review.`);
    return true;
  }
  function seedStep(flow, state, index) {
    const config = flow.steps[index];
    saveStep(flow, state, index, { fields: Object.fromEntries(config.fields.map(f => [f.label, String(f.example)])),
      rows: clone(config.examples), notes: 'Fictional demonstration record — replace before real use.', rationale: '', decision: '', checked: false,
      tool: ['canvas','prototype'].includes(config.editor?.kind) ? M.fromRows(config,config.examples) : M.empty(), manual:X.blank() });
  }
  const forward = decision => ['Advance', 'Pursue'].includes(decision);
  function getInput(state, index) {
    return index > 0 ? state.steps[index-1].artifact : state.incoming;
  }
  function priorCurrent(state, index) {
    return state.steps.slice(0, index).every(s => s.status === 'approved' && forward(s.decision));
  }
  function num(step, label) { return Number(step.fields[label]); }
  function gateErrors(flow, state, index) {
    const config = flow.steps[index], step = state.steps[index], errors = [];
    if (!priorCurrent(state, index)) errors.push('Approve all earlier steps with an advancing decision before approving this output.');
    if (index === 0 && !state.incoming) errors.push('Load a fictional incoming brief or accept an approved lifecycle handoff first.');
    config.fields.forEach(f => {
      const value = String(step.fields[f.label] ?? '').trim();
      if (!value) errors.push(`Enter ${f.label}.`);
      if (f.type === 'number' && value && (!Number.isFinite(Number(value)) || Number(value) < 0)) errors.push(`${f.label} must be a non-negative finite number.`);
      if (f.type === 'number' && /%|0–100/.test(f.label) && Number(value) > 100) errors.push(`${f.label} must be at most 100.`);
      if (f.type === 'select' && !f.options.includes(value)) errors.push(`Choose a valid ${f.label}.`);
    });
    if (!step.rows.length) errors.push('Add at least one artifact record.');
    if (!M.valid(step.tool)) errors.push('The artifact design data is invalid.');
    if (['canvas','prototype'].includes(config.editor?.kind)) {
      if (!step.tool?.nodes.length) errors.push('Create at least one design node or prototype screen.');
      if (step.tool?.nodes.some(n=>!n.title.trim()||!n.body.trim())) errors.push('Give each design node a title and description.');
    }
    if (step.rows.some(row => row.some(cell => !String(cell).trim()))) errors.push('Complete every cell in your artifact records (use “Unknown” or “Not applicable” explicitly where appropriate).');
    config.columns.forEach((column, col) => {
      if (/\/ 5|1–5/.test(column)) {
        if (step.rows.some(row => !Number.isFinite(Number(row[col])) || Number(row[col]) < 1 || Number(row[col]) > 5)) errors.push(`${column}: scores must be between 1 and 5.`);
      }
    });
    if (!step.checked) errors.push('Review the incoming artifact and activity checklist, then confirm the review checkbox.');
    if (!step.rationale.trim()) errors.push('Record the rationale for your review decision.');
    if (!config.choices.includes(step.decision)) errors.push('Choose a review decision.');
    const n = flow.number, f = step.fields;
    if (n === 1 && index === 4) {
      const totals = {};
      step.rows.forEach(r => { totals[r[0]] = (totals[r[0]] || 0) + Number(r[3]); });
      if (step.rows.some(r => !Number.isFinite(Number(r[3])) || Number(r[3]) <= 0)) errors.push('Every scoring weight must be positive.');
      if (Object.values(totals).some(v => Math.abs(v-100) > 0.001)) errors.push('Criterion weights must total 100 for each segment.');
    }
    if (n === 1 && index === 6 && step.rows.some(r => !['A', 'B', 'C'].includes(r[1].trim().toUpperCase()))) errors.push('Segment tiers must be A, B or C.');
    if (n === 6 && index === 3 && f['Compliance review'] !== 'Approved for simulation') errors.push('The simulated contact-compliance gate is not approved. Do not contact blocked people.');
    if (n === 6 && index === 3 && step.rows.some(r => r[5].trim().toLowerCase() !== 'no' || r[4].trim().toLowerCase() !== 'simulation approved')) errors.push('Suppressed or unknown-permission contacts cannot enter the outreach handoff.');
    if (n === 7 && index === 3 && f['Compliance review'] !== 'Approved for simulation') errors.push('Message review must be approved before simulated sending.');
    if (n === 7 && index === 4 && f['Suppression state'] !== 'Clear') errors.push('Suppressed contact: simulated sending is blocked.');
    if (n === 8 && index === 1 && f['Booking state'] !== 'Confirmed' && forward(step.decision)) errors.push('Confirm the meeting or retain a hold decision while rescheduling.');
    if (n === 7 && index >= 5) {
      const reply = state.steps[5].fields['Reply classification'];
      if (reply !== 'Interested' && forward(step.decision)) errors.push('Only interested responders can advance to engagement. Use nurture/stop or revise the sequence.');
    }
    if (n === 8 && index >= 5 && state.steps[5].fields.Outcome !== 'Advance' && forward(step.decision)) errors.push('Nurtured or disqualified engagements cannot advance to discovery.');
    if (n === 10 && index >= 2 && ['Rejected', 'Need more evidence'].includes(state.steps[2].fields['Pain status']) && forward(step.decision)) errors.push('Rejected or unsupported pains cannot advance. Retain the record and return to discovery when needed.');
    if (n === 13 && index === 2 && step.rows.some(r => r[3].trim().toLowerCase() !== 'pass') && forward(step.decision)) errors.push('Resolve failed or partial QA criteria before approving the live demo.');
    if (n === 14 && index === 3 && f['Approval state'] !== 'Approved for simulation') errors.push('All simulated internal approvals are required.');
    if (n === 14 && index === 4 && f['Concession requires reapproval'] === 'Yes') errors.push('A concession requires returning to Step 4 for reapproval.');
    if (n === 14 && index === 5 && f['Final approval'] !== 'Approved for simulation') errors.push('Final simulated legal/finance approval is required.');
    if (n === 14 && index === 6 && (f['Seller signature'] !== 'Simulated signed' || f['Customer signature'] !== 'Simulated signed')) errors.push('Both simulated signatures are required before delivery handoff.');
    if (n === 15 && index === 2 && num(step, 'Active users') > num(step, 'Licensed users')) errors.push('Active users cannot exceed licensed users.');
    if (n === 15 && index === 2 && f['Go-live state'] !== 'Live in simulation' && forward(step.decision)) errors.push('Go-live must be accepted before advancing to outcome measurement.');
    return errors;
  }
  function metrics(flow, step, index) {
    const f = label => num(step, label);
    if ((flow.number === 4 && index === 3) || (flow.number === 10 && index === 3)) return { 'Estimated annual effort cost (EUR)': f('People affected')*f('Hours per person per week')*f('Loaded hourly cost (EUR)')*f('Working weeks per year') };
    if (flow.number === 5 && index === 3) {
      const value = f('Deal value (EUR)'), cost = f('Delivery cost (EUR)'), p = f('Win probability (%)')/100;
      return { 'Expected revenue (EUR)': value*p, 'Gross margin (%)': value ? (value-cost)/value*100 : 0, 'Risk-adjusted contribution less pursuit cost (EUR)': (value-cost)*p-f('Pursuit cost (EUR)') };
    }
    if (flow.number === 12 && index === 3) return { 'Estimated delivery cost with contingency (EUR)': f('Engineering days')*f('Daily cost (EUR)')*(1+f('Contingency (%)')/100) };
    if (flow.number === 14 && index === 1) return { 'Estimated first-year ROI (%)': f('First-year price (EUR)') ? (f('Annual benefit estimate (EUR)')-f('First-year price (EUR)'))/f('First-year price (EUR)')*100 : 0 };
    if (flow.number === 14 && index === 2) return { 'Discounted price (EUR)': f('List price (EUR)')*(1-f('Discount (%)')/100) };
    if (flow.number === 15 && index === 2) return { 'Active adoption (%)': f('Licensed users') ? f('Active users')/f('Licensed users')*100 : 0 };
    if (flow.number === 15 && index === 3) return { 'Hours recovered per week': f('Baseline hours per week')-f('Current hours per week'), 'Annualized capacity value (EUR)': (f('Baseline hours per week')-f('Current hours per week'))*f('Loaded hourly cost (EUR)')*f('Working weeks per year') };
    if (flow.number === 15 && index === 4) return { 'Illustrative health index (equal-weight average)': (f('Adoption score (0–100)')+f('Value score (0–100)')+f('Sentiment score (0–100)'))/3 };
    if (flow.number === 1 && index === 4) {
      const scores = {}, weights = {};
      step.rows.forEach(r => { scores[r[0]] = (scores[r[0]] || 0)+Number(r[2])*Number(r[3]); weights[r[0]] = (weights[r[0]] || 0)+Number(r[3]); });
      return Object.fromEntries(Object.entries(scores).sort((a,b) => b[1]/weights[b[0]]-a[1]/weights[a[0]]).map(([k,v]) => [`${k} · weighted score / 5`, weights[k] ? v/weights[k] : 0]));
    }
    const scored = flow.steps[index].columns.map((c,i) => /\/ 5/.test(c) ? i : -1).filter(i => i >= 0);
    if (scored.length) return Object.fromEntries(step.rows.map((r,i) => [`${i+1}. ${r[0]} · illustrative equal-weight mean / 5`, scored.reduce((sum,c) => sum+Number(r[c]),0)/scored.length]));
    return {};
  }
  function approve(flow, state, index) {
    const errors = gateErrors(flow, state, index);
    if (errors.length) return errors;
    const step = state.steps[index], config = flow.steps[index];
    step.revision++;
    const previous = getInput(state, index);
    const lineage = previous ? [...(previous.lineage || []), { stage: previous.stage || 'External', step: previous.step || 0, title: previous.title, revision: previous.revision || 1 }] : [];
    const old = step.artifact;
    step.artifact = { stage: flow.number, slug: flow.slug, step: index+1, title: config.output, owner: config.owner,
      revision: step.revision, approvedAt: now(), simulated: true, fields: clone(step.fields), columns: config.columns,
      rows: clone(step.rows), notes: step.notes, decision: step.decision, rationale: step.rationale, tool: clone(step.tool || M.empty()), manual:clone(step.manual||X.blank()),
      metrics: metrics(flow, step, index), inputSnapshot: previous ? { ...clone(previous), inputSnapshot: undefined } : null, lineage };
    if (old) state.history.unshift({ at: now(), event: 'Previous artifact revision', detail: `Step ${index+1} revision ${old.revision}`, artifact: old });
    step.status = forward(step.decision) ? 'approved' : 'hold';
    invalidate(state, index+1);
    log(state, 'Review recorded', `Step ${index+1}: ${step.decision}; revision ${step.revision}.`);
    return [];
  }
  function rework(flow, state, index, reason) {
    invalidate(state, index);
    state.steps[index].status = 'draft';
    state.steps[index].checked = false;
    state.current = index+1;
    log(state, 'Rework requested', `Step ${index+1}: ${reason}`);
  }
  function setIncoming(state, artifact) {
    state.incoming = clone(artifact);
    invalidate(state, 0);
    log(state, 'Incoming artifact loaded', artifact.title);
  }
  function makeDemoInput(flow) {
    return { title: flow.number === 1 ? 'Leadership intent: automate logistics invoice workflows' : `Fictional Stage ${flow.number-1} handoff for ${flow.title}`,
      stage: flow.number === 1 ? 'Leadership' : flow.number-1, step: 7, revision: 1, simulated: true,
      fields: { Scenario: 'Northstar Freight · fictional EU logistics account', Offering: 'Invoice automation with human exception review', Context: flow.sections['2'], Caution: 'Example only. No real research, consent, sending, signatures or deployment.' },
      columns: ['Artifact', 'Context'], rows: [['Incoming brief', 'Editable fictional scenario']], lineage: [] };
  }
  function publish(flow, state) {
    if (!state.steps.every(s => s.status === 'approved' && forward(s.decision))) throw new Error('Approve all seven current outputs with advancing decisions before publishing.');
    const artifact = clone(state.steps[6].artifact);
    artifact.bundle = state.steps.map(s => { const a = clone(s.artifact); delete a.inputSnapshot; return a; });
    state.published = { at: now(), revision: artifact.revision };
    log(state, 'Lifecycle handoff published', artifact.title);
    return artifact;
  }
  return { key, createState, validateState, saveStep, seedStep, gateErrors, metrics, approve, rework, setIncoming, makeDemoInput, publish, getInput, priorCurrent, forward, clone, log };
});