// Shared definitions and quality checks keep the guided UI and API in agreement.
export const STEPS = [
  { title: 'Kickoff & briefing', tool: 'Brief canvas', owner: 'Commercial lead', input: 'Offering, customer examples and delivery constraints.', output: 'A focused one-page brief.', guide: ['Describe what you can actually deliver, not a future product promise.', 'Ask the lead which outcome and deal size matter, where you can deliver, and what to exclude.', 'Read the brief back to the lead. Record sources, caveats and the review date.'], check: 'A colleague can explain the offering, objective and exclusions without hidden context.' },
  { title: 'Brainstorm candidate markets', tool: 'Opportunity board', owner: 'Analyst + Strategist', input: 'The agreed brief and its exclusions.', output: 'A broad, traceable idea bank.', guide: ['Start with existing customer cases: identify their industry, buyer and job to be done.', 'Explore adjacent industries using original case studies, association pages and job ads.', 'Keep one idea per card. Record its angle, relevance and source; do not rank yet. Around 20–40 ideas is guidance, not a quota.'], check: 'Explore more than one possibility; every idea has a reason, not just an industry name.' },
  { title: 'Cluster & define segments', tool: 'Segment builder', owner: 'Analyst', input: 'Raw candidate ideas with their source links.', output: 'Defined, findable buying populations.', guide: ['Group ideas only when they describe substantially the same buyer and workflow.', 'Retain the original idea IDs. Write inclusion and exclusion rules, geography and company size.', 'Test a real directory or search filter. Record how someone would find matching companies. Roughly 8–15 segments is guidance.'], check: 'Every segment has idea lineage, a membership definition and a practical find method.' },
  { title: 'Research each segment', tool: 'Evidence notebook', owner: 'Analyst + Data analyst', input: 'Defined segments and the questions you need to resolve.', output: 'Source-backed evidence sheets with confidence and gaps.', guide: ['Research Size, Demand, Trends and Alternatives. Use original sources and licensed access.', 'For counts, record geography, period, units and method. Label proxies and estimates explicitly.', 'Capture a short quote, URL, observed date and interpretation. Include opposing signals; copied releases are not independent sources.'], check: 'Each claim is traceable. Research covers all four lenses; uncertainty remains visible.' },
  { title: 'Compare & score', tool: 'Weighted scorecard', owner: 'Strategist + Lead', input: 'Evidence sheets, not intuition alone.', output: 'A ranked table and weight-sensitivity comparison.', guide: ['Agree weights totaling 100 and the 1–5 scale before scoring. Higher always means better, including Low competition and Low risk.', 'Give each rating a reason and cite evidence from that segment. Leave unknown ratings blank.', 'Review ties and test an alternative weight mix. A rank is a comparison, not proof of demand.'], check: 'Every score is supported; missing values are not silently treated as zero.' },
  { title: 'Challenge conclusions', tool: 'Challenge desk', owner: 'Reviewer / skeptic', input: 'The complete ranked table and original evidence.', output: 'Reviewed ranking with resolved objections.', guide: ['Reopen the largest claim and check its population, date and calculation.', 'Challenge buyer accessibility and overlooked substitutes. Log severity, owner and required evidence.', 'Return source issues to Research and weighting issues to Score. Explain resolutions; a checkbox alone is not evidence.'], check: 'Every segment is explicitly reviewed; unresolved high-severity findings block commitment.' },
  { title: 'Decide & commit', tool: 'Decision & target brief', owner: 'Commercial lead', input: 'Reviewed ranking and remaining caveats.', output: 'A dated decision and exportable target brief.', guide: ['Assign A = pursue now, B = watch/research later, C = drop. Explain the decision and the condition for changing it.', 'For A segments, provide hard filters, exclusions and directory/query examples a company researcher can use.', 'Record the accountable decision maker, recipient and caveats. Export and share the brief yourself; Slate does not send it or begin Company Discovery.'], check: 'At least one eligible Tier A segment is findable and reviewed, with no unresolved high-severity objections.' },
];
export const CRITERIA = [ ['size', 'Market size', 10], ['urgency', 'Urgency', 20], ['fit', 'Offering fit', 25], ['access', 'Accessibility', 15], ['competition', 'Low competition', 10], ['strategy', 'Strategic fit', 10], ['risk', 'Low risk', 10] ];
export const LENSES = ['Size', 'Demand', 'Trends', 'Alternatives'];
export const EMPTY_BRIEF = { offering: '', buyer: '', goal: '', geography: '', dealSize: '', exclusions: '', constraints: '', sources: '', lead: '', reviewDate: '', caveats: '' };
export function emptyDiscovery() {
  return { brief: { ...EMPTY_BRIEF }, ideas: [], segments: [], evidence: [], weights: Object.fromEntries(CRITERIA.map(([k,, w]) => [k, w])), scores: [], reviews: [], challenges: [], decisions: [], commitment: { lead: '', recipient: '', date: '', caveats: '' }, completed: [] };
}
export const STEP_FIELDS = [['brief'], ['ideas'], ['segments'], ['evidence'], ['weights', 'scores'], ['reviews', 'challenges'], ['decisions', 'commitment']];
export function changedCompletedStep(saved, next) {
  return saved.completed.find(step => STEP_FIELDS[step - 1].some(key => JSON.stringify(saved[key]) !== JSON.stringify(next[key])));
}
const text = x => typeof x === 'string' && !!x.trim();
export const safeURL = value => { try { return ['https:', 'http:'].includes(new URL(value).protocol); } catch { return false; } };
const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value || '') && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
export function ranking(d, weights = d.weights) {
  const total = CRITERIA.reduce((n, [key]) => n + Number(weights[key] || 0), 0);
  return d.segments.map(segment => {
    const scores = CRITERIA.map(([key]) => d.scores.find(r => r.segmentId === segment.id && r.criterion === key));
    const supported = scores.every(r => r && Number.isInteger(r.value) && r.value >= 1 && r.value <= 5 && text(r.reason) && r.evidenceIds.length && r.evidenceIds.every(id => d.evidence.some(e => e.id === id && e.segmentId === segment.id)));
    const score = supported && total === 100 ? scores.reduce((n, r) => n + r.value * Number(weights[r.criterion]), 0) / total : null;
    return { segment, score };
  }).sort((a, b) => (b.score ?? -1) - (a.score ?? -1) || a.segment.name.localeCompare(b.segment.name));
}
export function issues(d, step) {
  const list = [], need = (ok, message) => { if (!ok) list.push(message); };
  if (step === 1) {
    for (const key of ['offering', 'buyer', 'goal', 'geography', 'dealSize', 'exclusions', 'constraints', 'sources', 'lead']) need(text(d.brief[key]), `Brief: fill ${key}.`);
    need(validDate(d.brief.reviewDate), 'Brief: enter a valid review date.');
  }
  if (step === 2) {
    need(d.ideas.length >= 2, 'Add at least two candidate ideas to avoid a single favored market.');
    d.ideas.forEach((r, i) => need(text(r.name) && text(r.angle) && text(r.reason) && safeURL(r.source), `Idea ${i + 1}: add name, angle, relevance and an HTTP(S) source.`));
  }
  if (step === 3) {
    need(d.segments.length > 0, 'Define at least one segment.');
    d.segments.forEach((r, i) => {
      need(['name', 'buyer', 'problem', 'industry', 'geography', 'size', 'includes', 'excludes', 'findMethod'].every(k => text(r[k])), `Segment ${i + 1}: complete its definition and find method.`);
      need(r.ideaIds.length > 0 && r.ideaIds.every(id => d.ideas.some(x => x.id === id)), `Segment ${i + 1}: link its originating ideas.`);
    });
  }
  if (step === 4) {
    need(d.segments.length > 0, 'Define segments first.');
    d.segments.forEach(s => LENSES.forEach(lens => need(d.evidence.some(r => r.segmentId === s.id && r.lens === lens), `${s.name}: add ${lens.toLowerCase()} evidence.`)));
    d.evidence.forEach((r, i) => {
      need(['claim', 'quote', 'interpretation', 'scope', 'gaps'].every(k => text(r[k])) && safeURL(r.url) && validDate(r.date) && !!r.confidence && !!r.kind && !!r.direction, `Evidence ${i + 1}: complete source, date, scope, interpretation, confidence and gaps (write “None identified” if appropriate).`);
      if (r.lens === 'Size') need(text(r.method), `Evidence ${i + 1}: explain units and the size calculation or proxy method.`);
    });
  }
  if (step === 5) {
    need(CRITERIA.reduce((n, [k]) => n + d.weights[k], 0) === 100, 'Criterion weights must total 100.');
    need(d.segments.length > 0, 'Define segments before scoring.');
    ranking(d).forEach(r => need(r.score !== null, `${r.segment.name}: give all seven criteria a 1–5 score, reason and segment evidence.`));
  }
  if (step === 6) {
    need(d.segments.length > 0, 'No segments to review.');
    d.segments.forEach(s => need(d.reviews.some(r => r.segmentId === s.id && text(r.reviewer) && text(r.notes) && validDate(r.date)), `${s.name}: record a reviewer, date and verification notes.`));
    d.challenges.forEach((r, i) => {
      need(['claim', 'problem', 'required', 'owner'].every(k => text(r[k])), `Challenge ${i + 1}: complete the concern, evidence request and owner.`);
      need(r.severity !== 'High' || r.state === 'Resolved', `Challenge ${i + 1}: resolve the high-severity finding.`);
      if (r.state === 'Resolved') need(text(r.resolution) && r.evidenceIds.length > 0, `Challenge ${i + 1}: explain the resolution and link supporting evidence.`);
    });
  }
  if (step === 7) {
    need(['lead', 'recipient', 'caveats'].every(k => text(d.commitment[k])) && validDate(d.commitment.date), 'Complete the decision maker, handoff recipient, date and caveats.');
    need(d.decisions.some(r => r.tier === 'A'), 'Select at least one Tier A segment to commit a target brief.');
    d.segments.forEach(s => {
      const r = d.decisions.find(x => x.segmentId === s.id);
      need(r && text(r.reason) && text(r.condition) && !!r.tier, `${s.name}: assign a tier, reason and reconsideration condition.`);
      if (r?.tier === 'A') need(text(r.filters) && text(r.exclusions) && text(r.queries), `${s.name}: supply hard filters, exclusions and example queries for the target brief.`);
    });
  }
  return list;
}

// Strict bounded schema: drafts may be incomplete, but not malformed or dangling.
export function validateDiscovery(value) {
  const bad = message => { const e = new Error(message); e.status = 400; throw e; };
  const object = (v, keys, at) => {
    if (!v || typeof v !== 'object' || Array.isArray(v) || Object.keys(v).some(k => !keys.includes(k)) || keys.some(k => !(k in v))) bad(`Invalid ${at} fields.`);
  };
  const str = (v, max = 4000) => { if (typeof v !== 'string' || v.length > max) bad('Text exceeds allowed length or is not text.'); };
  const ids = v => { if (!Array.isArray(v) || v.length > 200 || new Set(v).size !== v.length || v.some(x => typeof x !== 'string' || !/^[\w-]{1,80}$/.test(x))) bad('Invalid linked record IDs.'); };
  const schemas = {
    ideas: ['id', 'name', 'angle', 'reason', 'source'],
    segments: ['id', 'name', 'buyer', 'problem', 'industry', 'geography', 'size', 'includes', 'excludes', 'findMethod', 'ideaIds'],
    evidence: ['id', 'segmentId', 'lens', 'claim', 'quote', 'url', 'date', 'scope', 'kind', 'direction', 'confidence', 'interpretation', 'method', 'gaps'],
    scores: ['id', 'segmentId', 'criterion', 'value', 'reason', 'evidenceIds'],
    reviews: ['id', 'segmentId', 'reviewer', 'date', 'notes'],
    challenges: ['id', 'segmentId', 'claim', 'problem', 'severity', 'required', 'owner', 'state', 'resolution', 'evidenceIds'],
    decisions: ['id', 'segmentId', 'tier', 'reason', 'condition', 'filters', 'exclusions', 'queries'],
  };
  object(value, Object.keys(emptyDiscovery()), 'workspace');
  object(value.brief, Object.keys(EMPTY_BRIEF), 'brief'); Object.values(value.brief).forEach(x => str(x));
  object(value.commitment, ['lead', 'recipient', 'date', 'caveats'], 'commitment'); Object.values(value.commitment).forEach(x => str(x));
  object(value.weights, CRITERIA.map(([k]) => k), 'weights');
  Object.values(value.weights).forEach(w => { if (!Number.isInteger(w) || w < 0 || w > 100) bad('Weights must be integers between 0 and 100.'); });
  for (const [collection, keys] of Object.entries(schemas)) {
    const rows = value[collection];
    if (!Array.isArray(rows) || rows.length > (collection === 'scores' ? 350 : 200)) bad('Too many records.');
    if (new Set(rows.map(r => r?.id)).size !== rows.length) bad('Duplicate record IDs.');
    rows.forEach(r => {
      object(r, keys, collection);
      keys.forEach(k => { if (k.endsWith('Ids')) ids(r[k]); else if (k === 'value') { if (r[k] !== null && (!Number.isInteger(r[k]) || r[k] < 1 || r[k] > 5)) bad('Ratings must be 1–5 or blank.'); } else str(r[k]); });
      if (!/^[\w-]{1,80}$/.test(r.id)) bad('Invalid record ID.');
      if (r.segmentId !== undefined && !value.segments.some(s => s.id === r.segmentId)) bad('Select an existing segment.');
      if (r.ideaIds?.some(id => !value.ideas.some(x => x.id === id))) bad('Unknown originating idea.');
      if (r.evidenceIds?.some(id => !value.evidence.some(x => x.id === id && x.segmentId === r.segmentId))) bad('Evidence must belong to this segment.');
      for (const key of ['source', 'url']) if (r[key] && !safeURL(r[key])) bad('Source links must use HTTP or HTTPS.');
      const enums = { lens: LENSES, kind: ['Direct', 'Proxy', 'Estimate'], direction: ['Supporting', 'Opposing', 'Neutral'], confidence: ['Low', 'Medium', 'High'], severity: ['Low', 'Medium', 'High'], state: ['Open', 'Resolved'], tier: ['A', 'B', 'C'], criterion: CRITERIA.map(([k]) => k) };
      for (const [k, choices] of Object.entries(enums)) if (r[k] && !choices.includes(r[k])) bad(`Invalid ${k}.`);
      if (r.date && !validDate(r.date)) bad('Invalid observation/review date.');
    });
    if (['scores', 'reviews', 'decisions'].includes(collection)) {
      const unique = rows.map(r => r.segmentId + ':' + (r.criterion || ''));
      if (new Set(unique).size !== unique.length) bad('Duplicate segment record.');
    }
  }
  if (value.segments.length > 50) bad('Limit discovery to 50 segments.');
  if (!Array.isArray(value.completed) || value.completed.some((n, i) => n !== i + 1) || value.completed.length > 7) bad('Completion must follow the seven-step order.');
  return value;
}