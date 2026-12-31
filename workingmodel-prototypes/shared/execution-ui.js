/* Each creation tool has its own dependency contract, procedure and manual tool set. */
(function(){
  'use strict';
  const X=window.ExecutionCore,H=window.SlateHelp;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const labels={missing:'Missing',draft:'Draft only',stale:'Needs refresh',hold:'On hold',example:'Fictional entry',approved:'Approved',accepted:'Accepted',reference:'Reference only'};
  function readState(slug){try{return JSON.parse(localStorage.getItem(window.WorkflowCore.key(slug))||'null');}catch{return null;}}
  function inputs(flow,state,index){return X.resolve(flow,state,index,readState,window.WORKFLOW_MANIFEST);}
  function sourceURL(flow,item){
    if(item.kind==='local')return '#step-'+item.step;
    const n=item.artifact?.stage||item.stage,meta=window.WORKFLOW_MANIFEST.find(f=>f.number===n);
    return meta?'../'+meta.slug+'/index.html#step-'+(item.artifact?.step||item.step):'';
  }
  function inputCards(flow,state,index,renderArtifact){
    const all=inputs(flow,state,index);
    return `<section class="panel dependency-panel" data-step-contract="${flow.steps[index].execution.id}"><div class="panel-head"><div><h2>Required inputs for this creation tool</h2><p class="subtitle">${all.length} input sources · ${all.filter(a=>a.ready).length} complete current snapshots. Missing information stays visible; nothing is auto-invented.</p></div></div><div class="panel-body"><div class="dependency-list">${all.map(item=>{
      const a=item.artifact,url=sourceURL(flow,item),guidance=H.forStep(item.kind==='entry'&&a?.stage? a.stage:item.stage,item.step);
      return `<article class="dependency-card" data-input-id="${item.id}" data-input-status="${item.status}"><header><div><span class="eyebrow">${item.kind==='local'?'Earlier step':item.kind==='external'?'Additional workflow input':'Workflow entry'}</span><h3>${esc(item.title)}</h3></div><span class="badge ${item.ready?'approved':item.status==='missing'?'':'stale'}">${labels[item.status]}</span></header><p>${esc(item.purpose)}</p><small>${esc(item.origin)}${a?` · revision ${esc(a.revision||1)}`:''}</small>
        <details ${!a?'open':''}><summary>Exact information needed · ${item.fields.length} fields / ${item.columns.length} record columns</summary><div class="required-field-grid">${item.fields.map(f=>`<div><strong>${esc(f)}${H.icon(f,guidance?.fields[f])}</strong><p class="${a?.fields?.[f]?'':'missing-input'}">${esc(a?.fields?.[f]||'Not supplied by this input')}</p></div>`).join('')}</div>${item.columns.length?`<p class="help">Required record columns:</p><div class="record-schema">${item.columns.map(c=>`<span>${esc(c)}${H.icon(c,guidance?.columns[c])}</span>`).join('')}</div>`:''}</details>
        ${a&&(item.missingFields.length||item.missingColumns.length||item.missingCells.length)?`<p class="missing-input">Check missing/incomplete: ${esc([...new Set([...item.missingFields,...item.missingColumns,...item.missingCells])].join(', '))}.</p>`:''}
        ${a?`<details><summary>Inspect actual values, records & artifact</summary>${renderArtifact(a,true)}</details>`:''}
        <div class="actions">${url?`<a class="small-button button" href="${url}">Open source step ↗</a>`:''}${a?`<button class="small-button" data-execution-action="copy-input" data-input="${item.id}">Copy this input into notes</button>`:''}</div>
        ${item.status==='reference'?'<p class="help">A saved artifact from another workflow is not an accepted handoff. Confirm the same account/context before using it.</p>':''}
      </article>`;
    }).join('')}</div><details class="manual-supplies"><summary>Other inputs the person must obtain</summary><p>${esc(flow.steps[index].execution.supplies)}</p><p class="help">These sources are not supplied automatically by Slate. Use only approved, non-sensitive sample data in this browser-local prototype.</p></details></div></section>`;
  }
  function render(flow,state,index){
    const step=state.steps[index],s=flow.steps[index],e=s.execution,m=step.manual||X.blank();
    const tools=e.tools.map(k=>window.SLATE_TOOLS[k]);
    return `<section class="panel execution-workbench" data-execution-id="${e.id}"><div class="panel-head"><div><div class="eyebrow">MANUAL EXECUTION · ${e.id}</div><h2>${esc(s.editor.title)} · work plan</h2><p class="subtitle">A dedicated procedure and tool selection for workflow ${flow.number}, step ${index+1} — not a single tool for the whole stage.</p></div><span class="badge">${Object.values(m.checks).filter(Boolean).length}/${e.actions.length} actions noted</span></div><div class="panel-body"><ol class="execution-actions">${e.actions.map((a,i)=>`<li><label><input type="checkbox" data-manual-check="${i}" ${m.checks[i]?'checked':''}><span>${esc(a)}</span></label></li>`).join('')}</ol><div class="notice">Checking an action records your local progress only. It does not verify research, send messages, book meetings, execute code or sign contracts.</div><details class="external-tools" open><summary>Tools / websites for this step · ${tools.length}</summary><div class="external-tool-grid">${tools.map(t=>`<article class="external-tool" data-provider="${t.id}"><h3>${esc(t.name)}</h3><p>${esc(t.use)}</p>${t.url?`<a class="creation-link external-launch" href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">Open external tool ↗</a>`:'<span class="badge">Use account/vendor-specific URL</span>'}<details><summary>Access, fallback & output to bring back</summary><p><strong>Access:</strong> ${esc(t.access)}</p><p><strong>Return:</strong> ${esc(t.returns)}</p><p class="help">Candidate manual option, not a connected service. Opening it does not share your Slate input or complete the step.</p></details></article>`).join('')}</div></details>
      <details class="manual-result" open><summary>Record the result from a manual tool</summary><p class="help">Register a document link, external record ID or result description. Do not paste secrets or personal/confidential information. No file upload or provider verification is implied.</p><div class="form-grid"><label class="field"><span class="field-label">Tool used</span><select id="manual-provider">${tools.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}<option value="other">Other approved manual tool</option></select></label><label class="field"><span class="field-label">Artifact / record title</span><input id="manual-title" placeholder="Reviewed evidence sheet v2"></label><label class="field"><span class="field-label">Reference URL (optional)</span><input id="manual-url" type="url" placeholder="https://…"></label><label class="field wide"><span class="field-label">Observed result / external ID / caveats</span><textarea id="manual-result" placeholder="What was actually produced; which version or external ID; what remains uncertain"></textarea></label></div><button class="small-button" data-execution-action="add-reference">Save manual result reference</button><div class="manual-references">${m.references.map(r=>`<article><h4>${esc(r.title)}</h4><span class="badge">MANUALLY REPORTED · NOT PROVIDER VERIFIED</span><p>${esc(r.result)}</p><small>${esc(window.SLATE_TOOLS[r.tool]?.name||r.tool)} · ${esc(r.at)}</small><div class="actions">${X.safeURL(r.url)?`<a href="${esc(X.safeURL(r.url))}" target="_blank" rel="noopener noreferrer">Open saved reference ↗</a>`:''}<button class="small-button" data-execution-action="remove-reference" data-id="${esc(r.id)}">Remove</button></div></article>`).join('')||'<p class="help">No manual result references yet.</p>'}</div></details>
      <div class="completion-rule"><h3>Before this output is ready</h3><p>${esc(e.completion)}</p></div></div></section>`;
  }
  function collect(step){
    const data=JSON.parse(JSON.stringify(step.manual||X.blank()));
    document.querySelectorAll('[data-manual-check]').forEach(el=>data.checks[el.dataset.manualCheck]=el.checked);
    const title=document.querySelector('#manual-title');
    if(title)data.draft={tool:document.querySelector('#manual-provider').value,title:title.value,url:document.querySelector('#manual-url').value,result:document.querySelector('#manual-result').value};
    return data;
  }
  function supplement(data){
    if(!data)return '';
    return `<details><summary>Manual work record · ${Object.values(data.checks).filter(Boolean).length} actions / ${data.references.length} references</summary><p class="help">Self-reported progress and external references, not independently verified execution.</p>${data.references.map(r=>`<article><h4>${esc(r.title)}</h4><p class="source-text">${esc(r.result)}</p><small>${esc(r.tool)} · ${esc(r.at)}</small>${X.safeURL(r.url)?`<p><a href="${esc(X.safeURL(r.url))}" target="_blank" rel="noopener noreferrer">Reference ↗</a></p>`:''}</article>`).join('')}</details>`;
  }
  function bind({flow,state,index,save,collect:saveCurrent,rerender,toast}){
    const draft=state.steps[index].manual?.draft;
    if(draft){
      for(const key of ['title','url','result'])document.querySelector('#manual-'+key).value=draft[key];
      if([...document.querySelector('#manual-provider').options].some(o=>o.value===draft.tool))document.querySelector('#manual-provider').value=draft.tool;
    }
    document.querySelectorAll('[data-execution-action]').forEach(el=>el.addEventListener('click',()=>{
      saveCurrent();const step=state.steps[index],manual=JSON.parse(JSON.stringify(step.manual||X.blank()));
      try{
        if(el.dataset.executionAction==='copy-input'){
          const source=inputs(flow,state,index).find(s=>s.id===el.dataset.input);
          save({notes:step.notes+'\n\n'+X.copySummary(source)});rerender();
        }else if(el.dataset.executionAction==='add-reference'){
          const title=document.querySelector('#manual-title').value.trim(),url=document.querySelector('#manual-url').value.trim(),result=document.querySelector('#manual-result').value.trim();
          if(!title||!result)throw Error('Enter the artifact title and the observed result or caveat.');
          if(url&&!X.safeURL(url))throw Error('Use an http(s) reference URL without embedded credentials.');
          manual.references.push({id:window.ArtifactModel.uid('manual'),tool:document.querySelector('#manual-provider').value,title,url:X.safeURL(url),result,at:new Date().toISOString()});
          manual.draft={tool:'',title:'',url:'',result:''};
          save({manual});rerender();toast('Manual result reference saved. It is not a verified external event.');
        }else if(el.dataset.executionAction==='remove-reference'){
          if(!confirm('Remove this manual reference from the draft? Earlier approved versions remain in history.'))return;
          manual.references=manual.references.filter(r=>r.id!==el.dataset.id);save({manual});rerender();
        }
      }catch(error){toast(error.message);}
    }));
  }
  window.ExecutionUI={inputs,render,inputCards,collect,supplement,bind};
})();