(function () {
  'use strict';
  const flows = window.WORKFLOW_MANIFEST;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  function progress(flow) {
    try {
      const state = JSON.parse(localStorage.getItem(WorkflowCore.key(flow.slug)) || 'null');
      return state && Array.isArray(state.steps) ? state.steps.filter(s => s.status === 'approved').length : 0;
    } catch { return 0; }
  }
  const total = flows.reduce((sum,f) => sum+progress(f),0);
  document.getElementById('app').innerHTML = `<main class="portal"><header class="portal-header"><a class="brand" href="index.html"><span class="brand-mark">S</span> Slate</a><nav class="portal-navigation" aria-label="Workspace navigation"><a href="index.html" aria-current="page">Workflows</a><a href="README.md">Documentation</a></nav><span class="badge">LOCAL DEMO WORKSPACE</span></header>
    <section class="hero"><div><div class="eyebrow">Business operations</div><h1>Workflow directory</h1><p>Manage the customer lifecycle in one workspace. Review each step’s output, open its creation tool, and hand approved work to the next owner.</p><div class="actions"><a class="button primary" href="${flows[0].slug}/index.html">Open Market Discovery →</a></div></div><aside class="hero-aside"><div class="eyebrow">Workspace progress</div><strong>${total} <span style="font-size:14px;color:#8292a5">/ 105</span></strong><div>steps approved</div><p>15 workflows · Progress is saved in this browser. Connect stages with an approved handoff.</p></aside></section>
    <div class="notice">Prototype only · All supplied people, companies, sources and results are fictional. No external services, emails, signatures or deployments are performed. Do not enter sensitive information.</div>
    <div class="portal-controls"><input id="search" type="search" aria-label="Search lifecycle stages" placeholder="Find a stage, activity or outcome…"><span class="muted" id="result-count">15 lifecycle stages</span></div><section class="stage-grid" id="stage-grid" aria-label="Lifecycle applications"></section>
    <p class="help" style="margin-top:26px">The lifecycle closes the loop: delivery and customer success feed new, evidence-backed opportunities into Pain-Point Identification or Opportunity Assessment. Every workspace includes a complete source reference, an interactive process map, a rendered SVG flowchart, and editable Mermaid source.</p></main>`;
  function render(query = '') {
    const results = flows.filter(f => `${f.title} ${f.goal}`.toLowerCase().includes(query.toLowerCase()));
    document.getElementById('result-count').textContent = `${results.length} lifecycle stages`;
    document.getElementById('stage-grid').innerHTML = results.map(f => {
      const done = progress(f);
      return `<article class="stage-card"><div class="card-meta"><span class="eyebrow">WORKFLOW ${String(f.number).padStart(2,'0')}</span><span class="badge ${done===7?'approved':''}">${done===7?'APPROVED':done?'IN PROGRESS':'NOT STARTED'}</span></div><h2>${esc(f.title)}</h2><p>${esc(f.goal)}</p><div class="progress-track"><span style="width:${done/7*100}%"></span></div><small>${done} of 7 steps approved</small><div class="actions"><a class="button primary" href="${f.slug}/index.html">Open workspace →</a><a class="button" href="${f.slug}/flowchart.html">Process map</a></div></article>`;
    }).join('') || '<div class="empty">No matching stage. Try “research”, “customer” or “delivery”.</div>';
  }
  document.getElementById('search').addEventListener('input', e => render(e.target.value));
  render();
})();