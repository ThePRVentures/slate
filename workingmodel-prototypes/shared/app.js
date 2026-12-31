(function () {
  'use strict';
  const flow = window.WORKFLOW, C = window.WorkflowCore, manifest = window.WORKFLOW_MANIFEST, Editors = window.ArtifactEditors;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const $ = s => document.querySelector(s);
  const Help = window.SlateHelp;
  const Execution = window.ExecutionUI;
  const help = (label, text, example='') => Help.icon(label,text,example);
  let state = C.createState(flow), storageWarning = '', timer, toastTimer, errors = [], tab = 'work', toolMode = false;
  try {
    const raw = localStorage.getItem(C.key(flow.slug));
    if (raw) {
      const parsed = JSON.parse(raw);
      if (C.validateState(flow, parsed)) state = parsed;
      else storageWarning = 'Saved data is not compatible. It has not been overwritten. Export or reset deliberately to start over.';
    }
  } catch { storageWarning = 'Browser storage is unavailable or saved data is corrupt. Changes are held in memory; export a JSON backup.'; }
  let allowOverwrite = !storageWarning;
  function persist() {
    if (!allowOverwrite) return;
    try { localStorage.setItem(C.key(flow.slug), JSON.stringify(state)); }
    catch { storageWarning = 'Browser storage is full or blocked. Your changes remain in memory. Export a backup now.'; }
    const status = $('#save-state');
    if (status) status.textContent = storageWarning ? 'Not saved to browser — export a backup' : 'Saved locally · '+new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
  }
  function toast(message) {
    const target = $('#toast'); target.textContent = message; target.style.display = 'block';
    clearTimeout(toastTimer); toastTimer = setTimeout(() => target.style.display = 'none', 4500);
  }
  function badge(status) { return `<span class="badge ${esc(status)}">${esc(status.replace('-', ' ').toUpperCase())}</span>`; }
  function artifactView(a, compact = false) {
    if (!a) return '<div class="empty">No approved artifact yet. Complete and approve the preceding step, or load a fictional incoming brief.</div>';
    const guidance=Help.forStep(a.stage,a.step);
    return `<div class="artifact-preview"><div class="artifact-title">${esc(a.title)}${help(a.title,guidance?.output)}</div><div class="pill-row"><span class="badge">SIMULATED ARTIFACT</span><span class="badge">REVISION ${esc(a.revision || 1)}</span></div>
      <div class="artifact-fields">${Object.entries(a.fields || {}).map(([k,v]) => `<dl><dt>${esc(k)}${help(k,guidance?.fields[k])}</dt><dd>${esc(v)}</dd></dl>`).join('')}</div>
      ${a.rows?.length ? `<div class="table-scroll"><table><thead><tr>${(a.columns || []).map(c => `<th>${esc(c)}${help(c,guidance?.columns[c])}</th>`).join('')}</tr></thead><tbody>${a.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
      ${a.notes?`<details><summary>Author’s working notes</summary><pre class="source-text">${esc(a.notes)}</pre></details>`:''}${Editors.artifactSupplement(a.tool)}${Execution.supplement(a.manual)}
      ${a.rationale ? `<p class="help" style="margin-top:12px"><strong>Decision rationale:</strong> ${esc(a.rationale)}</p>` : ''}
      ${!compact && a.lineage?.length ? `<details><summary>Input lineage · ${a.lineage.length} upstream artifacts</summary><ol class="guide-list">${a.lineage.map(l => `<li>Stage ${esc(l.stage)} / Step ${esc(l.step)} · ${esc(l.title)} · revision ${esc(l.revision)}</li>`).join('')}</ol></details>` : ''}
      ${a.bundle?.length ? `<details><summary>Complete incoming stage bundle · ${a.bundle.length} outputs</summary>${a.bundle.map(b => `<details><summary>Step ${b.step}: ${esc(b.title)}</summary>${artifactView(b, true)}</details>`).join('')}</details>` : ''}</div>`;
  }
  function incomingOffer() {
    try {
      const raw = localStorage.getItem(`workflow-lab:handoff:${flow.number}`);
      const offer = JSON.parse(raw || 'null');
      if (!offer || !offer.artifact || !offer.fromSlug) return null;
      const source = JSON.parse(localStorage.getItem(C.key(offer.fromSlug)) || 'null');
      if (!source?.published || source.published.at !== offer.publishedAt || !source.steps.every(s => s.status === 'approved')) return { stale: true };
      return offer;
    } catch { return null; }
  }
  function currentUpstreamWarning() {
    const sourceSlug = state.incoming?.slug;
    if (!sourceSlug) return '';
    try {
      const source = JSON.parse(localStorage.getItem(C.key(sourceSlug)) || 'null');
      if (!source?.published || source.published.at !== state.incoming.acceptedPublishedAt) return 'The lifecycle source changed after you accepted this handoff. Re-publish and accept the new handoff before advancing this stage.';
    } catch { return 'Cannot verify the upstream lifecycle handoff. Reaccept a current handoff before advancing.'; }
    return '';
  }
  function readRoute() {
    const match = location.hash.match(/^#step-([1-7])(\/tool)?$/);
    toolMode = !!match?.[2];
    if (match) { state.current = Number(match[1]); tab = 'work'; }
    else if (['#overview','#map','#report','#reference','#history'].includes(location.hash)) tab = location.hash.slice(1);
    else tab = 'work';
  }
  function shell() {
    Help.hide();
    readRoute();
    const count = state.steps.filter(s => s.status === 'approved').length;
    const config = flow.steps[state.current-1];
    $('#app').innerHTML = `<div class="layout"><aside class="sidebar"><a class="brand" href="../index.html"><span class="brand-mark">S</span> Slate</a><div class="eyebrow">WORKFLOW ${String(flow.number).padStart(2,'0')}</div><h2>${esc(flow.title)}</h2><div class="progress-track"><span style="width:${count/7*100}%"></span></div><small>${count} of 7 steps approved</small><nav class="step-nav" aria-label="Workflow steps">${flow.steps.map((s,i) => `<a href="#step-${i+1}" class="${tab==='work' && state.current===i+1?'active':''}" ${tab==='work' && state.current===i+1?'aria-current="step"':''}><span class="num ${state.steps[i].status==='approved'?'done':state.steps[i].status==='stale'?'stale':''}">${state.steps[i].status==='approved'?'✓':i+1}</span><span>${esc(s.title)}<span class="step-caption">${esc(state.steps[i].status.replace('-',' '))}</span></span></a>`).join('')}</nav><hr><a class="source-link" href="../index.html">← Workflow directory</a><div class="side-bottom">Internal operations workspace.<br>Review, create and approve.<p style="margin-top:12px">Fictional data · local prototype<br>No external actions are executed.</p></div></aside>
      <div><header class="topbar"><div class="breadcrumb">Slate / Workflows / <strong>${esc(flow.title)}</strong></div><div class="top-actions"><span class="badge">LOCAL DEMO</span><button data-action="export">Export JSON</button><button data-action="import">Import backup</button><span class="avatar" title="Fictional local operator">DM</span></div></header><main class="workspace"><div class="page-heading"><div><div class="eyebrow">${tab==='work'?`STEP ${state.current} OF 7 · ${esc(config.owner)}`:'WORKFLOW WORKSPACE'}</div><h1>${esc(tab==='work'?config.title:({overview:'Your workflow at a glance',map:'The complete workflow',report:'Output & handoff report',reference:'Source model & quality guidance',history:'Decision & revision history'}[tab]))}</h1><p>${esc(tab==='work'?config.workspace:flow.goal)}</p></div><div class="actions"><a class="button" href="flowchart.html" target="_blank" rel="noopener">Open flowchart ↗</a></div></div>
      ${storageWarning?`<div class="notice error">${esc(storageWarning)}</div>`:''}<div class="notice">Demo workspace · Saved in this browser only. Examples and approvals are simulated; no external actions are performed.</div>
      <nav class="tabs" aria-label="Workspace views"><a href="#overview" class="${tab==='overview'?'active':''}">Workflow overview</a><a href="#step-${state.current}" class="${tab==='work'?'active':''}">Step overview</a><a href="#map" class="${tab==='map'?'active':''}">Process map</a><a href="#report" class="${tab==='report'?'active':''}">Outputs & handoff</a><a href="#reference" class="${tab==='reference'?'active':''}">Reference</a><a href="#history" class="${tab==='history'?'active':''}">Activity</a></nav>
      ${errors.length?`<div class="notice error" role="alert" tabindex="-1" id="validation-errors"><strong>Review the following before continuing</strong><ul>${errors.map(e=>`<li>${esc(e)}</li>`).join('')}</ul></div>`:''}
      <div id="view">${tab==='work'?(toolMode?workView():stepOverviewView()):tab==='overview'?overviewView():tab==='map'?mapView():tab==='report'?reportView():tab==='reference'?referenceView():historyView()}</div>
      <footer class="footer-actions no-print"><p id="save-state" class="storage-state">${storageWarning?'Changes held in memory':`Browser-local workspace · ${esc(new Date(state.updatedAt).toLocaleString())}`}</p><button class="small-button danger" data-action="reset">Reset this application</button></footer></main></div></div><input class="hidden" id="import-file" type="file" accept="application/json,.json">`;
    bind();
  }
  function inputPanel() {
    const index = state.current-1, input = C.getInput(state,index), offer = incomingOffer();
    return `<section class="panel"><div class="panel-head"><h3>01 · Incoming artifact</h3>${badge(index>0?state.steps[index-1].status:input?'draft':'not-started')}</div><div class="panel-body">${index===0?`<p class="help">Start independently with a fictional brief, or accept an approved handoff from another lifecycle application.</p><div class="actions" style="margin-bottom:15px"><button class="small-button" data-action="demo-input">Load fictional incoming brief</button>${offer&&!offer.stale?'<button class="small-button primary" data-action="accept-handoff">Accept lifecycle handoff</button>':''}</div>${offer?.stale?'<div class="notice warning">An upstream handoff is out of date. Re-publish it before importing.</div>':''}`:''}
      ${index>0&&!C.priorCurrent(state,index)?'<div class="notice warning">Earlier work is not currently approved. You may draft here, but approval is blocked until upstream outputs are current.</div>':''}
      ${currentUpstreamWarning()?`<div class="notice warning">${esc(currentUpstreamWarning())}</div>`:''}
      ${eventStatusView()}${input?`<details class="incoming-drawer"><summary><span class="artifact-title">${esc(input.title)}</span> · Inspect inputs, evidence & lineage</summary>${artifactView(input)}</details>`:artifactView(input)}${input?'<div class="actions" style="margin-top:14px"><button class="small-button" data-action="carry-input">Copy incoming summary into working notes</button></div>':''}
      ${flow.number===10&&index===0?'<p class="help" style="margin-top:12px">This stage also consumes the original Stage 4 hypotheses. The discovery handoff keeps upstream lineage; load the saved pain register below when available.</p><button class="small-button" data-action="pain-context">Attach Stage 4 pain register to notes</button>':''}</div></section>`;
  }
  function fieldView(f, i) {
    const value = state.steps[state.current-1].fields[f.label] ?? '';
    const attr = `id="field-${i}" data-field="${esc(f.label)}"`;
    return `<label class="field ${f.type==='textarea'?'wide':''}"><span class="field-label">${esc(f.label)} <span class="muted">*</span>${help(f.label,f.help,String(f.example))}</span>${f.type==='textarea'?`<textarea ${attr} placeholder="${esc(f.example)}">${esc(value)}</textarea>`:f.type==='select'?`<select ${attr}><option value="">Choose…</option>${f.options.map(o=>`<option ${o===value?'selected':''}>${esc(o)}</option>`).join('')}</select>`:`<input ${attr} type="${f.type}" ${f.type==='number'?'min="0" step="any"':''} value="${esc(value)}" placeholder="${esc(f.example)}">`}</label>`;
  }
  function eventStatusView() {
    if (flow.number !== 7 || state.current < 6) return '';
    const reply = state.steps[5].fields['Reply classification'];
    if (!reply) return '';
    return `<div class="notice ${reply==='Interested'?'':'warning'}"><strong>Sequence status: ${reply==='No reply'?'awaiting response within approved cadence':'STOPPED'}</strong><br>${reply==='Interested'?'Interested reply: no more sequence touches. Eligible for the engagement handoff.':reply==='Unsubscribe'?'Opt-out recorded: suppress further contact. No engagement handoff is allowed.':reply==='Bounce'?'Bounced channel: stop sending and reverify the contact.':reply==='No reply'?'Do not infer interest. Reassess messaging or hold; no engagement handoff yet.':'Reply received: stop automated follow-ups. Nurture or handle the objection manually.'}</div>`;
  }
  function metricsView() {
    const values = C.metrics(flow, state.steps[state.current-1], state.current-1);
    if (!Object.keys(values).length) return '';
    return `<div class="metrics">${Object.entries(values).map(([k,v])=>`<div class="metric"><strong>${Number.isFinite(v)?new Intl.NumberFormat(undefined,{maximumFractionDigits:2}).format(v):'—'}</strong><span>${esc(k)}${help(k,Help.metric(k))}</span></div>`).join('')}</div><p class="help">Calculated from your entries, not external evidence. Scores use equal weights unless the table has explicit weights. Higher is better; competition/risk scores mean lower competition/risk. Capacity value is not guaranteed cash savings.</p>`;
  }
  function routesView() {
    return flow.branches.filter(b=>b.fromStep===state.current).map(b=>`<div class="route-card"><p>${esc(b.condition)}</p>${/^S\d$/.test(b.to)?`<button class="small-button" data-action="rework" data-target="${b.to.slice(1)}">Request rework at Step ${b.to.slice(1)}</button>`:b.to.startsWith('STAGE')?`<button class="small-button" data-action="cross-route" data-target="${b.to.slice(5)}">Route back to Stage ${b.to.slice(5)}</button>`:`<span class="badge">${b.to==='STOP'?'STOP / EXCLUDE':'HOLD / NURTURE'}</span>`}</div>`).join('');
  }
  function workView() {
    const i = state.current-1, s = flow.steps[i], v = state.steps[i];
    return `<div class="tool-return no-print"><a href="#step-${state.current}">← Artifact overview</a><span>CREATION TOOL / ${esc(s.editor.title)}</span><button data-action="view-artifact">Save & view artifact ↗</button></div><div class="journey"><div class="journey-card"><small>Input · ${i?'previous step':'stage entry'}</small><strong>${esc(i?flow.steps[i-1].output:'Business context / approved upstream handoff')}</strong></div><span class="journey-arrow">→</span><div class="journey-card focus"><small>Human activity · ${state.current}/7</small><strong>${esc(s.workspace)}</strong></div><span class="journey-arrow">→</span><div class="journey-card"><small>Output · ${i===6?'next lifecycle stage':'next step'}</small><strong>${esc(s.output)}${help(s.output,s.outputHelp)}</strong></div></div>
      <div class="step-grid"><div>${inputPanel()}${Execution.inputCards(flow,state,i,artifactView)}${Execution.render(flow,state,i)}${Editors.render(flow,state,i,fieldView)}
      <section class="panel"><div class="panel-head"><h2>03 · Review & produce the output</h2>${badge(v.status)}</div><div class="panel-body"><div class="output-card"><small>THIS STEP PRODUCES</small><div class="artifact-title">${esc(s.output)}${help(s.output,s.outputHelp)}</div><small>Next owner: ${esc(i<6?flow.steps[i+1].owner:flow.number===15?'Account team · Stage 4 / 5':manifest[flow.number].title)}</small></div>
      <div class="form-grid"><label class="field"><span class="field-label">Human decision *${help("Human decision","The disposition selected by the reviewer for this output. An advancing choice passes current, validated work forward; hold or rework prevents downstream approval.")}</span><select id="decision"><option value="">Choose a decision…</option>${s.choices.map(d=>`<option ${d===v.decision?'selected':''}>${esc(d)}</option>`).join('')}</select></label><label class="field wide"><span class="field-label">Decision rationale / requested rework *${help("Decision rationale / requested rework","Why this output is ready, or what must be corrected. Record the supporting evidence, assumptions and specific changes needed before it can be trusted.")}</span><textarea id="rationale" placeholder="Why is this output trustworthy enough to pass on, or what must change?">${esc(v.rationale)}</textarea></label></div><label class="check-label"><input id="review-check" type="checkbox" ${v.checked?'checked':''}><span>I reviewed the incoming artifact, completed the activities, and checked the evidence/assumptions. This is a simulated human review, not a real-world verification.</span></label><div class="actions"><button data-action="save">Save draft</button><button class="primary" data-action="approve">${esc(s.action)} →</button>${v.artifact?'<button data-action="export-artifact">Download output</button>':''}</div>${v.artifact?`<details style="margin-top:18px"><summary>Last recorded output · revision ${v.artifact.revision}${v.status!=='approved'?' · not current':''}</summary>${artifactView(v.artifact)}</details>`:''}</div></section></div>
      <aside class="step-aside"><section class="panel"><div class="panel-head"><h3>The human working guide</h3></div><div class="panel-body"><div class="owner"><span class="avatar">${state.current}</span><div><small>RESPONSIBLE OWNER</small><br><strong>${esc(s.owner)}</strong></div></div><ol class="guide-list">${s.activities.map(a=>`<li>${esc(a)}</li>`).join('')}</ol><p class="source-link" style="margin-top:18px">Source: <a href="source.md" target="_blank" rel="noopener">${esc(flow.sourceFile)}</a>, line ${s.sourceLine}</p></div></section><section class="panel"><div class="panel-head"><h3>Decisions & exception paths</h3></div><div class="panel-body"><p class="help">Approval passes the actual artifact to the next step. Reworking an earlier step preserves records but invalidates downstream approvals.</p>${routesView()||'<p class="help">If inputs are incomplete, hold this output or revisit the earlier step. Do not treat a draft as approved.</p>'}${i>0?`<button class="small-button" data-action="rework" data-target="${i}">Request previous-step rework</button>`:''}<details style="margin-top:15px"><summary>Stage quality checks</summary><div class="source-text">${esc(flow.sections['7'])}</div></details></div></section></aside></div>
      <div class="footer-actions no-print"><a class="button" href="${i?'#step-'+i:'#overview'}">← ${i?'Previous step':'Overview'}</a><a class="button" href="${i<6?'#step-'+(i+2):'#report'}">${i<6?'Open next step':'View report & publish handoff'} →</a></div>`;
  }
  function stepOverviewView() {
    const i=state.current-1, s=flow.steps[i], draft=state.steps[i];
    const approved=draft.status==='approved' && draft.artifact;
    const fields=approved?draft.artifact.fields:draft.fields;
    const rows=approved?draft.artifact.rows:draft.rows;
    const notes=approved?draft.artifact.notes:draft.notes;
    const tool=approved?draft.artifact.tool:draft.tool;
    const values=approved?draft.artifact.metrics:C.metrics(flow,draft,i);
    const filled=s.fields.filter(f=>String(fields[f.label]??'').trim()).length;
    const input=C.getInput(state,i);
    const inputCurrent=i?C.priorCurrent(state,i):!!input;
    const next=i<6?flow.steps[i+1].title:flow.number===15?'Expansion → Stage 4 / 5':manifest[flow.number].title;
    return `<section class="artifact-overview" aria-label="Step artifact overview">
      <div class="page-ribbon"><span>WORKFLOW ${String(flow.number).padStart(2,'0')} / STEP ${String(state.current).padStart(2,'0')}</span><a class="creation-link" href="#step-${state.current}/tool">${filled||rows.length?'Edit':'Open'} creation tool ↗</a></div>
      <div class="notebook-spread"><article class="artifact-sheet"><header class="sheet-heading"><div class="eyebrow">${approved?'APPROVED OUTPUT':'ARTIFACT OVERVIEW · NOT APPROVED'}</div><h2>${esc(s.editor.title)}${help(s.editor.title,s.outputHelp)}</h2><p>${esc(s.output)}</p>${badge(draft.status)}</header>
      ${!approved?`<div class="draft-caption">${draft.status==='stale'?'Upstream work changed. This is a draft preview; the earlier approval is no longer current.':filled||rows.length?'Your current draft in its final reading layout. Saving or viewing does not approve it.':'No content yet. Open the creation tool to prepare this output.'}</div>`:''}
      <div class="final-sections">${s.fields.map((f,n)=>`<section class="final-section"><h3><span>${String(n+1).padStart(2,'0')}</span> ${esc(f.label)}${help(f.label,f.help,String(f.example))}</h3><div class="final-value ${String(fields[f.label]??'').trim()?'':'unwritten'}">${esc(fields[f.label]||'Not written yet — complete this section in the creation tool.')}</div></section>`).join('')}</div>
      ${Object.keys(fields).length && Object.keys(values||{}).length?`<section class="final-section"><h3>Calculated results</h3><div class="metrics">${Object.entries(values).map(([k,v])=>`<div class="metric"><strong>${Number.isFinite(v)?new Intl.NumberFormat(undefined,{maximumFractionDigits:2}).format(v):'—'}</strong><span>${esc(k)}${help(k,Help.metric(k))}</span></div>`).join('')}</div><p class="help">Calculated from entered data; estimates are not verified results.</p></section>`:''}
      <section class="final-section"><h3>Artifact records <span>${rows.length}</span>${help('Artifact records',s.recordsHelp)}</h3>${rows.length?`<div class="table-scroll"><table><thead><tr>${s.columns.map((c,col)=>`<th scope="col">${esc(c)}${help(c,s.columnHelp[col])}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(v=>`<td>${esc(v||'Not recorded')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:`<p class="unwritten">No records yet. This artifact will contain:</p><div class="record-schema">${s.columns.map((c,col)=>`<span>${esc(c)}${help(c,s.columnHelp[col])}</span>`).join('')}</div>`}</section>
      ${Editors.artifactSupplement(tool)}${Execution.supplement(approved?draft.artifact.manual:draft.manual)}${notes?`<section class="final-section"><h3>Working notes${help('Working notes','Additional observations, quotes, sources and inherited context retained with this artifact. Notes do not replace required fields or establish approval.')}</h3><div class="final-value">${esc(notes)}</div></section>`:''}
      ${approved?`<section class="final-section approval-stamp"><h3>Reviewed & recorded · Revision ${draft.artifact.revision}</h3><p>${esc(draft.artifact.rationale)}</p><small>${esc(draft.artifact.owner)} · ${esc(new Date(draft.artifact.approvedAt).toLocaleString())}</small></section>`:''}
      <footer class="sheet-footer"><span>${esc(flow.title)} / ${state.current}</span><a class="creation-link" href="#step-${state.current}/tool">Open creation tool ↗</a></footer></article>
      <aside class="margin-notes"><section class="margin-note"><span class="eyebrow">STEP OWNER</span><h3>${esc(s.owner)}</h3><p>${esc(s.editor.instructions)}</p><a class="creation-link" href="#step-${state.current}/tool">Use ${esc(Editors.types[s.editor.kind])} ↗</a></section>
      <section class="margin-note"><span class="eyebrow">DEPENDENCIES</span><h3>Input → Output → Next</h3><p><strong>From:</strong> ${esc(input?.title||'Incoming brief not loaded')}</p><p class="help">${inputCurrent?'Input available; inspect it in the tool before review.':'Upstream approval is needed before this output can be approved.'}</p><p><strong>To:</strong> ${esc(next)}</p><span class="badge">${filled}/${s.fields.length} sections written</span></section>
      <details class="margin-note"><summary>Step requirements</summary><ol class="guide-list">${s.activities.map(a=>`<li>${esc(a)}</li>`).join('')}</ol></details>
      ${currentUpstreamWarning()?`<div class="notice warning">${esc(currentUpstreamWarning())}</div>`:''}
      ${draft.artifact&&!approved?`<details class="margin-note"><summary>Previous recorded version · historical</summary>${artifactView(draft.artifact)}</details>`:''}
      <p class="workflow-tip">Create in the tool. Review the output here. Approval is a separate step.</p></aside></div>
      <nav class="folio-nav no-print" aria-label="Step overviews"><a href="${i?'#step-'+i:'#overview'}">← ${i?'Previous step':'Workflow overview'}</a><a href="${i<6?'#step-'+(i+2):'#report'}">${i<6?'Next step':'Outputs & handoff'} →</a></nav></section>`;
  }
  function overviewView() {
    return `<section class="panel"><div class="panel-body"><h2>One connected workflow, seven distinct workspaces</h2><p>${esc(flow.goal)}</p><div class="actions"><a class="button primary" href="#step-1">Start or resume the workflow →</a><button data-action="demo-input">Load fictional incoming brief</button></div><p class="help" style="margin:15px 0 0">1. Load an incoming brief. 2. Open each step and fill fields or load its example. 3. Edit records, review and approve. 4. Publish the final handoff. Drafts are flexible; approvals require current upstream work.</p></div></section><div class="step-overview">${flow.steps.map((s,i)=>`<section class="panel"><div class="panel-body"><div class="pill-row"><span class="eyebrow">STEP ${i+1}</span>${badge(state.steps[i].status)}</div><h3>${esc(s.workspace)}</h3><p><strong>Owner:</strong> ${esc(s.owner)}<br><strong>Output:</strong> ${esc(s.output)}${help(s.output,s.outputHelp)}</p><a href="#step-${i+1}">Open ${esc(s.title)} →</a></div></section>`).join('')}</div>`;
  }
  function mapView() {
    return `<section class="panel"><div class="panel-head"><div><h2>Inputs, owners, outputs & loops</h2><p class="subtitle">Click a node to open its step. Dashed routes are review / exception paths.</p></div><a class="button small-button" href="flowchart.mmd" download>Mermaid source ↓</a></div><div class="panel-body chart-view"><object data="flowchart.svg" type="image/svg+xml" aria-label="${esc(flow.title)} flowchart"><a href="flowchart.svg">Open vector flowchart</a></object></div></section><section class="panel"><div class="panel-head"><h3>Exception routing register</h3></div><div class="table-scroll"><table><thead><tr><th>From</th><th>Condition</th><th>Route</th></tr></thead><tbody>${flow.branches.map(b=>`<tr><td>Step ${b.fromStep}</td><td>${esc(b.condition)}</td><td>${esc(b.to)}</td></tr>`).join('')}</tbody></table></div></section>`;
  }
  function reportView() {
    return `<section class="panel"><div class="panel-head"><h2>Stage artifact report</h2><div class="actions no-print"><button data-action="print">Print / Save PDF</button><button data-action="export">Export workspace</button></div></div><div class="panel-body"><p>Each output preserves its fields, records, decision, owner, revision and upstream lineage. Stale outputs are historical, not current approvals.</p>${state.steps.map((s,i)=>`<section class="report-step"><h3>${i+1}. ${esc(flow.steps[i].title)} ${badge(s.status)}</h3>${artifactView(s.artifact)}</section>`).join('')}</div></section><section class="panel no-print"><div class="panel-head"><h2>Publish the lifecycle handoff</h2></div><div class="panel-body"><p>All seven steps must have current advancing approvals. Publishing makes the full stage bundle available to the destination application; open it and explicitly accept the handoff.</p>${flow.number===15?'<label class="field"><span class="field-label">Expansion destination</span><select id="handoff-destination"><option value="4">Stage 4 — Pain-Point Identification</option><option value="5">Stage 5 — Opportunity Assessment</option></select></label>':`<p><strong>Destination:</strong> Stage ${flow.number+1} · ${esc(manifest[flow.number].title)}</p>`}<div class="actions" style="margin-top:15px"><button class="primary" data-action="publish">Publish approved handoff →</button>${state.published?`<span class="badge approved">PUBLISHED ${esc(new Date(state.published.at).toLocaleString())}</span>`:''}</div><div id="publish-result"></div></div></section>`;
  }
  function referenceView() {
    return `<section class="panel"><div class="panel-head"><h2>Complete source document</h2><a class="button small-button" href="source.md" download>Download source copy</a></div><div class="panel-body"><p>All original roles, inputs, activities, judgment calls, handoffs, tools, quality checks and agent-conversion notes are retained below. This prototype is human-operated; it does not run AI agents.</p><pre class="source-text">${esc(flow.source)}</pre></div></section>`;
  }
  function historyView() {
    return `<section class="panel"><div class="panel-head"><h2>Local audit trail</h2><span class="badge">${state.history.length} EVENTS</span></div><div class="panel-body">${state.history.length?state.history.map(h=>`<article class="history-item"><time>${esc(new Date(h.at).toLocaleString())}</time><strong>${esc(h.event)}</strong><p>${esc(h.detail)}</p>${h.artifact?`<details><summary>View retained artifact revision</summary>${artifactView(h.artifact)}</details>`:''}</article>`).join(''):'<div class="empty">No actions yet. Drafts, approvals, input changes and rework requests appear here.</div>'}</div></section>`;
  }
  function collect() {
    clearTimeout(timer);
    if (tab !== 'work' || !$('#working-notes')) return;
    const fields = {}, rows = C.clone(state.steps[state.current-1].rows);
    document.querySelectorAll('[data-field]').forEach(el => fields[el.dataset.field] = el.value);
    document.querySelectorAll('[data-row][data-col]').forEach(el => rows[Number(el.dataset.row)][Number(el.dataset.col)] = el.value);
    C.saveStep(flow, state, state.current-1, { fields, rows, notes: $('#working-notes').value,
      decision: $('#decision').value, rationale: $('#rationale').value, checked: $('#review-check').checked,
      tool: Editors.collectTool(state.steps[state.current-1].tool), manual:Execution.collect(state.steps[state.current-1]) });
    persist();
  }
  function download(name, value) {
    const url = URL.createObjectURL(new Blob([JSON.stringify(value,null,2)], {type:'application/json'}));
    const link = document.createElement('a'); link.href=url; link.download=name; link.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function replaceConfirm(message) { return window.confirm(message+' Existing records and downstream approvals may need review.'); }
  function bind() {
    Help.enhance();
    if (tab === 'work' && toolMode) {
      $('#metrics').innerHTML=metricsView();
      Editors.bind({flow,state,index:state.current-1,collect,
        save:patch=>{C.saveStep(flow,state,state.current-1,patch);persist();},
        rerender:shell,toast});
      Execution.bind({flow,state,index:state.current-1,collect,
        save:patch=>{C.saveStep(flow,state,state.current-1,patch);persist();},rerender:shell,toast});
    }
    if (tab === 'overview') {
      try {
        const request = JSON.parse(localStorage.getItem(`workflow-lab:route:${flow.number}`) || 'null');
        if (request) $('#view').insertAdjacentHTML('afterbegin', `<div class="notice warning"><strong>Rework request from Stage ${esc(request.from)}</strong><br>${esc(request.reason || 'Review the upstream exception path and gather the missing evidence.')}<br><small>${esc(request.at)}</small></div>`);
      } catch { /* A malformed optional routing note must not block the workspace. */ }
    }
    document.querySelectorAll('[data-field],[data-row][data-col],[data-node-field],[data-tool-check],[data-manual-check],#manual-provider,#manual-title,#manual-url,#manual-result,#working-notes,#decision,#rationale,#review-check').forEach(el => el.addEventListener('input', () => {
      clearTimeout(timer); timer = setTimeout(() => { collect(); if ($('#metrics')) $('#metrics').innerHTML = metricsView(); }, 300);
      if ($('#save-state')) $('#save-state').textContent = 'Saving changes…';
    }));
    document.querySelectorAll('[data-action]').forEach(el => el.addEventListener('click', () => act(el.dataset.action, el)));
    $('#import-file').addEventListener('change', async e => {
      const file = e.target.files[0]; if (!file) return;
      if (file.size > 10*1024*1024) return toast('Backup is too large (maximum 10 MB).');
      try {
        const value = JSON.parse(await file.text());
        if (!C.validateState(flow,value)) throw new Error('This is not a compatible backup for this application.');
        if (!replaceConfirm('Replace this application with the imported backup?')) return;
        state=value; allowOverwrite=true; storageWarning=''; C.log(state,'Backup imported',file.name); persist(); shell(); toast('Backup imported.');
      } catch (error) { toast('Import failed: '+error.message); }
    });
  }
  function act(action, el) {
    collect(); errors=[]; const i=state.current-1, step=state.steps[i];
    if (action==='view-artifact') {
      persist(); location.hash='#step-'+state.current;
    } else if (action==='example') {
      if ((Object.keys(step.fields).some(k=>step.fields[k])||step.rows.length) && !replaceConfirm('Replace this step with its fictional example?')) return;
      C.seedStep(flow,state,i); persist(); shell(); toast('Step-specific example loaded. Review it before approval.');
    } else if (action==='demo-input') {
      if (state.incoming && !replaceConfirm('Replace the incoming artifact with a fictional brief?')) return;
      C.setIncoming(state,C.makeDemoInput(flow)); persist(); shell(); toast('Fictional incoming brief loaded.');
    } else if (action==='accept-handoff') {
      const offer=incomingOffer(); if (!offer||offer.stale) return toast('No current lifecycle handoff is available.');
      if (state.incoming&&!replaceConfirm('Accept this new lifecycle input?')) return;
      C.setIncoming(state,{...offer.artifact,acceptedPublishedAt:offer.publishedAt}); persist(); shell(); toast('Published upstream artifact accepted.');
    } else if (action==='carry-input') {
      const input=C.getInput(state,i); if (!input) return;
      C.saveStep(flow,state,i,{notes:step.notes+'\n\nINHERITED INPUT: '+input.title+'\n'+Object.entries(input.fields||{}).map(([k,v])=>k+': '+v).join('\n')}); persist(); shell();
    } else if (action==='pain-context') {
      try {
        const upstream=JSON.parse(localStorage.getItem(C.key(manifest[3].slug))||'null');
        if (upstream?.steps[6].status!=='approved') return toast('No approved Stage 4 pain register exists in this browser yet.');
        C.saveStep(flow,state,i,{notes:step.notes+'\n\nORIGINAL STAGE 4 PAIN REGISTER\n'+JSON.stringify(upstream.steps[6].artifact,null,2)}); persist(); shell();
      } catch { toast('The Stage 4 register could not be loaded.'); }
    } else if (action==='add-row') {
      C.saveStep(flow,state,i,{rows:[...step.rows,flow.steps[i].columns.map(()=> '')]}); persist(); shell();
    } else if (action==='delete-row') {
      if (!window.confirm('Remove this artifact record?')) return;
      C.saveStep(flow,state,i,{rows:step.rows.filter((_,r)=>r!==Number(el.dataset.row))}); persist(); shell();
    } else if (action==='save') { persist(); shell(); toast(storageWarning?'Draft is in memory; export a backup.':'Draft saved locally.');
    } else if (action==='approve') {
      const upstreamWarning=currentUpstreamWarning();
      errors=upstreamWarning?[upstreamWarning]:C.approve(flow,state,i); persist(); shell();
      if (errors.length) $('#validation-errors')?.focus(); else toast(step.status==='approved'?'Output approved. It is now available to the next step.':'Decision recorded. This workflow is on hold; no downstream approval is allowed.');
    } else if (action==='rework') {
      const reason=step.rationale.trim()||window.prompt('What must be corrected before this workflow advances?');
      if (!reason?.trim()) return;
      C.rework(flow,state,Number(el.dataset.target)-1,reason); persist(); location.hash='#step-'+el.dataset.target; shell();
    } else if (action==='cross-route') {
      const target=Number(el.dataset.target);
      if (!window.confirm(`Record this return route and open Stage ${target}? This is a rework request, not an approved forward handoff.`)) return;
      C.rework(flow,state,i,`Return to Stage ${target}: ${step.rationale||'Follow exception path'}`); persist();
      try { localStorage.setItem(`workflow-lab:route:${target}`,JSON.stringify({from:flow.number,reason:step.rationale,at:new Date().toISOString()})); } catch {}
      location.href='../'+manifest[target-1].slug+'/index.html#overview';
    } else if (action==='export') { download(flow.slug+'-backup.json',state);
    } else if (action==='export-artifact') { if(step.artifact) download(flow.slug+'-step-'+(i+1)+'.json',step.artifact);
    } else if (action==='import') { $('#import-file').click();
    } else if (action==='print') { window.print();
    } else if (action==='reset') {
      if (!window.confirm('Reset ONLY this application? Its drafts and history will be removed. Export a backup first. Published downstream snapshots will become stale.')) return;
      state=C.createState(flow); allowOverwrite=true; storageWarning=''; persist(); location.hash='#overview'; shell(); toast('This application was reset.');
    } else if (action==='publish') {
      try {
        if(currentUpstreamWarning()) throw new Error(currentUpstreamWarning());
        if(flow.number===15&&state.steps[6].fields['Expansion destination']==='No expansion yet') throw new Error('No expansion selected. Keep the relationship report without publishing an expansion handoff.');
        const target=flow.number===15?Number($('#handoff-destination').value):flow.number+1;
        if (flow.number===15 && !state.steps[6].fields['Expansion destination'].startsWith(`Stage ${target} `)) throw new Error('Choose the destination approved in Step 7, or revise that step and approve it again.');
        const artifact=C.publish(flow,state); persist();
        localStorage.setItem(`workflow-lab:handoff:${target}`,JSON.stringify({fromSlug:flow.slug,publishedAt:state.published.at,artifact}));
        shell(); $('#publish-result').innerHTML=`<div class="notice" style="margin-top:16px">Handoff published. <a href="../${manifest[target-1].slug}/index.html#step-1">Open Stage ${target}: ${esc(manifest[target-1].title)} →</a> then choose “Accept lifecycle handoff”.</div>`;
      } catch(error) { errors=[error.message]; shell(); $('#validation-errors')?.focus(); }
    }
  }
  window.addEventListener('hashchange',()=>{collect();errors=[];shell();window.scrollTo(0,0);});
  window.addEventListener('beforeunload',()=>collect());
  window.addEventListener('storage',e=>{if(e.key===C.key(flow.slug))toast('This application changed in another tab. Export unsaved work and reload before editing.');});
  shell();
})();