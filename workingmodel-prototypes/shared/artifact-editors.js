/* Purpose-built, accessible artifact tools. All edits use the workflow's real state. */
(function () {
  'use strict';
  const M=window.ArtifactModel;
  const help=window.SlateHelp.icon;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const button=(action,label,attrs='')=>`<button type="button" class="small-button" data-tool-action="${action}" ${attrs}>${label}</button>`;
  const types={document:'Document studio',board:'Card board',evidence:'Evidence library',scorecard:'Scorecard',review:'Review desk',
    planner:'Planning workspace',compare:'Comparison desk',canvas:'Visual designer',calculator:'Calculation worksheet',
    message:'Message composer',schedule:'Scheduling desk',inbox:'Triage desk',notebook:'Notepad',qualification:'Qualification canvas',prototype:'Prototype studio',signoff:'Sign-off desk'};
  let ui={scope:'',page:0,selected:'',running:false,screen:''};
  function cell(config,row,r,c) {
    const label=config.columns[c],value=row[c]||'', score=/\/ 5|1–5/.test(label);
    return `<label class="record-field"><span>${esc(label)}${help(label,config.columnHelp[c])}</span>${score?`<input type="number" min="1" max="5" step="1" data-row="${r}" data-col="${c}" value="${esc(value)}" aria-label="Row ${r+1}: ${esc(label)}">`:
      `<textarea rows="2" data-row="${r}" data-col="${c}" aria-label="Row ${r+1}: ${esc(label)}" placeholder="${esc(label)}">${esc(value)}</textarea>`}</label>`;
  }
  function controls(r,n) {
    return `<div class="record-actions">${button('up','↑',`data-index="${r}" aria-label="Move record ${r+1} up" ${r===0?'disabled':''}`)}${button('down','↓',`data-index="${r}" aria-label="Move record ${r+1} down" ${r===n-1?'disabled':''}`)}${button('duplicate','Duplicate',`data-index="${r}"`)}${button('remove','Remove',`data-index="${r}"`)}</div>`;
  }
  function records(config,step,mode='cards') {
    if(!step.rows.length) return '<div class="empty">Start with a blank record or use the step example. Your artifact is empty, not completed.</div>';
    return step.rows.map((row,r)=>`<article class="record-card ${mode}" data-record="${r}" data-search-text="${esc(row.join(' ').toLowerCase())}"><header><strong>${esc(row[0]||`Record ${r+1}`)}</strong><span class="badge">${r+1}</span></header>
      ${mode==='compare'?`<label class="check-label"><input type="checkbox" data-merge="${r}">Select for comparison / merge</label>`:''}
      ${mode==='review'?`<label class="check-label"><input type="checkbox" data-tool-check="row-${r}" ${step.tool?.checks['row-'+r]?'checked':''}>I inspected this record and its evidence</label>`:''}
      <div class="record-fields">${row.map((_,c)=>cell(config,row,r,c)).join('')}</div>${controls(r,step.rows.length)}</article>`).join('');
  }
  function notebook(config,step,fieldView) {
    const current=Math.min(ui.page,config.fields.length-1);
    return `<div class="notebook-layout"><nav class="page-list" aria-label="Notebook pages">${config.fields.map((f,i)=>button('page',esc(f.label),`data-index="${i}" aria-pressed="${i===current}"`)).join('')}</nav><div class="notepad"><div class="tool-toolbar"><span>Page ${current+1} / ${config.fields.length}</span>${button('stamp','Insert timestamp')}${button('quote','Insert quote prompt')}${button('action-note','Insert action prompt')}</div>${config.fields.map((f,i)=>`<section ${i===current?'':'hidden'} data-note-page="${i}">${fieldView(f,i)}</section>`).join('')}<p id="note-count" class="help"></p></div></div>`;
  }
  function documentEditor(config,step,fieldView) {
    return `<div class="document-layout"><nav class="document-outline" aria-label="Document outline"><strong>Sections</strong>${config.fields.map((f,i)=>`<a href="#" data-tool-action="focus-field" data-index="${i}">${i+1}. ${esc(f.label)}</a>`).join('')}</nav><div class="document-paper"><div class="eyebrow">DRAFT DOCUMENT · HUMAN AUTHORED</div><h2>${esc(config.editor.title)}</h2>${config.fields.map((f,i)=>`<section class="document-section">${fieldView(f,i)}</section>`).join('')}</div></div>`;
  }
  function fieldSet(config,fieldView) {return `<div class="form-grid">${config.fields.map(fieldView).join('')}</div>`;}
  function board(config,step) {
    const col=config.editor.groupColumn;
    const lanes=[...new Set([...config.editor.lanes,...step.rows.map(r=>r[col]||'Unsorted')])];
    if(!lanes.length)lanes.push('Unsorted');
    return `<div class="board-tools">${button('lane','+ New group')}<span class="help">Move a card with its group selector; titles and evidence stay editable.</span></div><div class="artifact-board">${lanes.map(lane=>`<section class="board-lane" data-drop-lane="${esc(lane)}"><h3>${esc(lane)} <span class="badge">${step.rows.filter(r=>(r[col]||'Unsorted')===lane).length}</span></h3>${step.rows.map((row,r)=>({row,r})).filter(({row})=>(row[col]||'Unsorted')===lane).map(({row,r})=>`<article class="sticky-card" data-record="${r}"><div class="record-fields">${row.map((_,c)=>c===col?`<label class="record-field"><span>${esc(config.columns[c])}${help(config.columns[c],config.columnHelp[c])}</span><select data-row="${r}" data-col="${c}" data-board-move aria-label="Row ${r+1}: ${esc(config.columns[c])}">${lanes.map(l=>`<option value="${esc(l==='Unsorted'?'':l)}" ${l===lane?'selected':''}>${esc(l)}</option>`).join('')}</select></label>`:cell(config,row,r,c)).join('')}</div>${controls(r,step.rows.length)}</article>`).join('')}${button('add-lane-card','+ Add card',`data-lane="${esc(lane==='Unsorted'?'':lane)}"`)}</section>`).join('')}</div>`;
  }
  function canvas(config,step) {
    const tool=step.tool||M.empty(),prototype=config.editor.kind==='prototype';
    const selected=tool.nodes.find(n=>n.id===ui.selected)||tool.nodes[0];
    const opts=tool.nodes.map(n=>`<option value="${esc(n.id)}">${esc(n.title||'Untitled')}</option>`).join('');
    return `<div class="tool-toolbar">${button('add-node',prototype?'+ Screen':'+ Component / activity')}${button('from-records','Create nodes from records')}${button('download-svg','Export SVG')}${prototype?button('run','Run click-through'):''}<span class="help">Drag a node, or edit its X / Y position. Connections are explicit, never inferred.</span></div>
      <div class="canvas-layout"><div class="diagram-scroll"><div class="diagram-surface" id="design-surface"><svg class="edge-layer" viewBox="0 0 1040 680" aria-label="Connections"><defs><marker id="edge-tip" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#626ac1"/></marker></defs>${tool.edges.map(e=>{const a=tool.nodes.find(n=>n.id===e.from),b=tool.nodes.find(n=>n.id===e.to);return `<g><path d="M${a.x+110} ${a.y+55} L${b.x+110} ${b.y+55}" stroke="#626ac1" stroke-width="2" marker-end="url(#edge-tip)"/><text x="${(a.x+b.x)/2+110}" y="${(a.y+b.y)/2+30}">${esc(e.label)}</text></g>`;}).join('')}</svg>${tool.nodes.map(n=>`<button type="button" class="design-node ${selected?.id===n.id?'selected':''}" data-node="${esc(n.id)}" style="left:${n.x}px;top:${n.y}px" aria-label="Select ${esc(n.title)}"><small>${esc(n.kind)}</small><strong>${esc(n.title||'Untitled')}</strong><span>${esc(n.body.slice(0,65))}</span></button>`).join('')}${!tool.nodes.length?'<div class="canvas-empty">Add the first node to begin.<br>Draw the actual artifact here; this is separate from the lifecycle flowchart.</div>':''}</div></div>
      <aside class="node-inspector"><h3>${prototype?'Screen':'Node'} inspector</h3>${selected?`<label class="field"><span class="field-label">Title</span><input data-node-field="title" data-node-id="${esc(selected.id)}" value="${esc(selected.title)}"></label><label class="field"><span class="field-label">Type</span><select data-node-field="kind" data-node-id="${esc(selected.id)}">${[...new Set([selected.kind,'Activity','Decision','System','Person','Screen'])].map(k=>`<option ${k===selected.kind?'selected':''}>${esc(k)}</option>`).join('')}</select></label><label class="field"><span class="field-label">${prototype?'Screen content / description':'Description / owner / evidence'}</span><textarea data-node-field="body" data-node-id="${esc(selected.id)}">${esc(selected.body)}</textarea></label><div class="form-grid">${['x','y'].map(axis=>`<label class="field"><span class="field-label">${axis.toUpperCase()}</span><input type="number" min="0" max="${axis==='x'?780:480}" data-node-field="${axis}" data-node-id="${esc(selected.id)}" value="${selected[axis]}"></label>`).join('')}</div>${button('remove-node','Delete node',`data-id="${esc(selected.id)}"`)}`:'<p class="help">Select or add a node.</p>'}
      <hr><h3>${prototype?'Interaction':'Connection'}</h3><label class="field"><span class="field-label">From</span><select id="edge-from">${opts}</select></label><label class="field"><span class="field-label">To</span><select id="edge-to">${opts}</select></label><label class="field"><span class="field-label">${prototype?'Button label':'Relationship / handoff label'}</span><input id="edge-label" placeholder="${prototype?'Continue to review':'Approved data'}"></label>${button('connect','Connect nodes')}
      <ul class="connection-list">${tool.edges.map(e=>`<li>${esc(tool.nodes.find(n=>n.id===e.from)?.title)} → ${esc(tool.nodes.find(n=>n.id===e.to)?.title)}<br><strong>${esc(e.label)}</strong> ${button('remove-edge','×',`data-id="${esc(e.id)}" aria-label="Remove connection ${esc(e.label)}"`)}</li>`).join('')}</ul></aside></div>${prototype?prototypePreview(tool):''}`;
  }
  function prototypePreview(tool) {
    if(!ui.running)return '';
    const screen=tool.nodes.find(n=>n.id===ui.screen)||tool.nodes[0];
    if(!screen)return '<div class="empty">Add a screen first.</div>';
    return `<section class="prototype-runner"><div class="tool-toolbar"><strong>LOCAL CLICK-THROUGH · NOT A DEPLOYED PRODUCT</strong>${button('restart','Restart')}${button('stop','Close preview')}</div><div class="prototype-screen"><div class="eyebrow">${esc(screen.kind)}</div><h2>${esc(screen.title)}</h2><p>${esc(screen.body)}</p><div class="actions">${tool.edges.filter(e=>e.from===screen.id).map(e=>button('navigate-screen',esc(e.label),`data-id="${esc(e.to)}"`)).join('')||'<span class="badge">End of this path</span>'}</div></div></section>`;
  }
  function calculator(config,step,fieldView,flow,index) {
    return `<div class="formula-strip"><strong>Formula</strong><p>${esc(M.formula(flow.number,index))}</p></div><div class="calculator-inputs">${fieldSet(config,fieldView)}</div><div class="scenario-actions"><label class="field"><span class="field-label">Scenario name</span><input id="scenario-name" placeholder="Conservative / base / optimistic"></label>${button('save-scenario','Save current scenario')}</div><div class="scenario-grid">${(step.tool?.scenarios||[]).map((s,i)=>`<article class="scenario-card"><h3>${esc(s.name)}</h3>${Object.entries(s.fields).filter(([,v])=>v!==''&&Number.isFinite(Number(v))).map(([k,v])=>`<div>${esc(k)}: <strong>${esc(v)}</strong></div>`).join('')}${button('load-scenario','Restore inputs',`data-index="${i}"`)}${button('remove-scenario','Remove',`data-index="${i}"`)}</article>`).join('')}</div>`;
  }
  function schedule(config,step,fieldView) {
    return `${fieldSet(config,fieldView)}<div class="schedule-picker"><label class="field"><span class="field-label">Local date</span><input type="date" id="slot-date"></label><label class="field"><span class="field-label">Local time</span><input type="time" id="slot-time"></label>${button('set-slot','Use this time')}</div><div id="calendar-preview" class="calendar-preview"></div><p class="help">The named timezone stays attached to the local time. This does not send invitations or reserve a calendar slot.</p>`;
  }
  function message(config,step,fieldView) {
    return `<div class="composer-layout"><div>${fieldSet(config,fieldView)}</div><aside class="message-preview"><span class="badge">COPY PREVIEW · NOT SENT</span><div id="message-preview"></div><p class="help">Preview shows your exact text. It does not invent a recipient, personalize automatically or add missing legal language.</p></aside></div>`;
  }
  function render(flow,state,index,fieldView) {
    const config=flow.steps[index],step=state.steps[index],e=config.editor;
    const scope=flow.slug+':'+index;
    if(ui.scope!==scope)ui={scope,page:0,selected:'',running:false,screen:''};
    let fields='',body='';
    if(e.kind==='document')fields=documentEditor(config,step,fieldView);
    else if(e.kind==='notebook')fields=notebook(config,step,fieldView);
    else if(e.kind==='message')fields=message(config,step,fieldView);
    else if(e.kind==='calculator')fields=calculator(config,step,fieldView,flow,index);
    else if(e.kind==='schedule')fields=schedule(config,step,fieldView);
    else fields=fieldSet(config,fieldView);
    if(e.kind==='canvas'||e.kind==='prototype')body=canvas(config,step);
    else if(e.kind==='board')body=board(config,step);
    else if(e.kind==='inbox')body=`<div class="inbox-layout"><div class="inbox-thread"><small>INCOMING CONVERSATION CONTEXT</small><pre>${esc(Object.entries((window.WorkflowCore.getInput(state,index)||{}).fields||{}).map(([k,v])=>k+': '+v).join('\n\n')||'Load the previous step’s conversation first.')}</pre></div><div><h3>Response / outcome record</h3>${records(config,step,'triage')}</div></div>`;
    else if(e.kind==='signoff')body=`<div class="signature-grid">${config.fields.filter(f=>/signature/i.test(f.label)).map(f=>`<div class="signature-card"><h3>${esc(f.label)}</h3><p>${esc(step.fields[f.label]||'Pending')}</p>${button('sign','Record simulated signature',`data-label="${esc(f.label)}"`)}</div>`).join('')}</div>${records(config,step)}`;
    else if(e.kind==='qualification') {
      const method=step.fields['Qualification framework']||'MEDDICC';
      body=`<div class="tool-toolbar"><strong>${esc(method)} dimensions</strong>${button('framework','Add missing framework dimensions')}</div><div class="qualification-grid">${records(config,step,'dimension')}</div>`;
    } else if(e.kind==='scorecard')body=`<div class="scorecard-grid">${records(config,step,'scored')}</div>`;
    else if(e.kind==='planner')body=`<ol class="planning-track">${step.rows.map((row,r)=>`<li><div class="plan-marker">${r+1}</div><article class="record-card"><div class="record-fields">${row.map((_,c)=>cell(config,row,r,c)).join('')}</div>${controls(r,step.rows.length)}</article></li>`).join('')}</ol>`;
    else if(e.kind==='compare')body=`${e.merge?`<div class="tool-toolbar">${button('merge','Merge selected records')}<span class="help">Conflicting values are preserved with “ | ”. Resolve canonical values manually.</span></div>`:''}<div class="comparison-grid">${records(config,step,'compare')}</div>`;
    else if(e.kind==='review')body=`<div class="review-progress"><strong>${Object.values(step.tool?.checks||{}).filter(Boolean).length} record checks marked</strong><p class="help">These checkmarks record your review effort; they do not prove correctness or grant approval.</p></div><div class="review-grid">${records(config,step,'review')}</div>`;
    else if(e.kind==='evidence')body=`<div class="evidence-toolbar"><label class="field"><span class="field-label">Find a claim, source or entity</span><input type="search" id="evidence-search" placeholder="Filter evidence cards…"></label><span id="evidence-count">${step.rows.length} records</span></div><div class="evidence-grid">${records(config,step,'evidence')}</div><p id="evidence-empty" hidden>No matching records.</p>`;
    else body=`<details class="document-records" open><summary>Supporting records · ${step.rows.length}</summary><div class="record-grid">${records(config,step)}</div></details>`;
    if(['canvas','prototype'].includes(e.kind))body+=`<details><summary>Component / process / build ledger · ${step.rows.length} records</summary><div class="record-grid">${records(config,step)}</div></details>`;
    return `<section class="panel artifact-tool" data-editor-kind="${e.kind}"><div class="panel-head"><div><div class="eyebrow">02 · ${types[e.kind]}</div><h2>${esc(e.title)}${help(e.title,config.outputHelp)}</h2><p class="subtitle">${esc(e.instructions)}</p></div><button class="small-button" data-action="example">Load step example</button></div>
      <div class="artifact-toolbar">${button('import','Bring in upstream records')}${button('preview','Preview draft artifact')}${button('download','Download Markdown')}<span class="badge">${esc(config.output)}${help(config.output,config.outputHelp)}</span></div>
      <div id="artifact-dialog"></div><div class="panel-body">${fields}<div id="metrics"></div><div class="artifact-primary">${body}</div><div class="tool-toolbar"><button class="small-button" data-action="add-row">+ Add record</button><span class="help">Fields and records are saved as the actual output. * Required when approving.</span></div>
      <details class="working-pad" open><summary>Working notepad & inherited context</summary><div class="tool-toolbar">${button('stamp-notes','Timestamp')}${button('notes-task','Action item')}</div><label class="field"><span class="field-label">Working notes & inherited context${help("Working notes & inherited context","Observations, source citations, unresolved questions and context copied from the preceding step. These notes are saved with the output; they do not establish approval.")}</span><textarea id="working-notes" class="lined-notes" placeholder="Observations, source citations, questions and next actions…">${esc(step.notes)}</textarea></label></details></div></section>`;
  }
  function importPanel(config,input) {
    if(!input?.rows?.length)return '<div class="notice warning">No incoming records yet. Approve the preceding step or accept a stage handoff first.</div>';
    return `<section class="mapping-dialog" aria-label="Map upstream records"><h3>Map the actual incoming artifact</h3><p>${esc(input.title)} · Nothing is overwritten. Choose source columns for the new records.</p><div class="form-grid">${config.columns.map((c,i)=>`<label class="field"><span class="field-label">${esc(c)} ${help(c,config.columnHelp[i])} ←</span><select data-map-col="${i}"><option value="-1">Leave blank for manual work</option>${input.columns.map((s,j)=>`<option value="${j}" ${s.toLowerCase()===c.toLowerCase()?'selected':''}>${esc(s)}</option>`).join('')}</select></label>`).join('')}</div><div class="source-choices">${input.rows.map((r,i)=>`<label class="check-label"><input type="checkbox" data-source-row="${i}" checked>${esc(r.join(' · '))}</label>`).join('')}</div>${button('apply-import','Append mapped records')}${button('close-dialog','Cancel')}</section>`;
  }
  function collectTool(tool) {
    const next=cloneTool(tool);
    document.querySelectorAll('[data-node-field]').forEach(el=>{
      const n=next.nodes.find(n=>n.id===el.dataset.nodeId);if(!n)return;
      const k=el.dataset.nodeField;
      n[k]=['x','y'].includes(k)?Math.max(0,Math.min(k==='x'?780:480,Number(el.value)||0)):el.value;
    });
    document.querySelectorAll('[data-tool-check]').forEach(el=>next.checks[el.dataset.toolCheck]=el.checked);
    return next;
  }
  function cloneTool(tool) {return JSON.parse(JSON.stringify(tool||M.empty()));}
  function bind(context) {
    const {flow,state,index,collect,save,rerender,toast}=context;
    const config=flow.steps[index],step=state.steps[index];
    let selectedInput=window.WorkflowCore.getInput(state,index);
    function importWorkspace(){
      const sources=[{id:'immediate',artifact:window.WorkflowCore.getInput(state,index),status:'current predecessor'} ,
        ...window.ExecutionUI.inputs(flow,state,index)].filter(x=>x.artifact?.rows?.length);
      if(!sources.length){document.querySelector('#artifact-dialog').innerHTML=importPanel(config,null);return;}
      function draw(id){
        const chosen=sources.find(x=>x.id===id)||sources[0];selectedInput=chosen.artifact;
        document.querySelector('#artifact-dialog').innerHTML=`<div class="mapping-source"><label class="field"><span class="field-label">Choose an upstream artifact to map</span><select id="mapping-source">${sources.map(x=>`<option value="${esc(x.id)}" ${x.id===chosen.id?'selected':''}>${esc(x.artifact.title)} · ${esc(x.status)}</option>`).join('')}</select></label><p class="help">Historical, example or reference-only sources can inform a draft, but do not count as current approval. Confirm account/context yourself.</p></div>`+importPanel(config,selectedInput);
        document.querySelector('#mapping-source').addEventListener('change',e=>draw(e.target.value));
      }
      draw('immediate');
    }
    function refresh(patch){save(patch);rerender();}
    function textDownload(name,text,type='text/plain') {
      const url=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');
      a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    }
    function insert(el,text) {
      if(!el||!['INPUT','TEXTAREA'].includes(el.tagName))return toast('Open a text page first.');
      const p=el.selectionStart??el.value.length;
      el.value=el.value.slice(0,p)+text+el.value.slice(el.selectionEnd??p);el.focus();
      el.setSelectionRange?.(p+text.length,p+text.length);collect();updateLive();
    }
    function action(el) {
      collect();const tool=cloneTool(step.tool),which=el.dataset.toolAction,r=Number(el.dataset.index);
      try {
        if(which==='page'){ui.page=r;rerender();}
        else if(which==='focus-field'){document.querySelector('#field-'+r)?.focus();}
        else if(which==='stamp'||which==='quote'||which==='action-note') {
          const area=document.querySelector(`[data-note-page="${ui.page}"] [data-field]`);
          insert(area,which==='stamp'?`\n[${new Date().toLocaleString()}] `:which==='quote'?'\nCustomer quote:\nSpeaker / source:\n':'\nAction:\nOwner:\nDue:\n');
        } else if(which==='stamp-notes'||which==='notes-task')insert(document.querySelector('#working-notes'),which==='stamp-notes'?`\n[${new Date().toLocaleString()}] `:'\n- [ ] Action | Owner | Due date\n');
        else if(which==='up'||which==='down') {
          const rows=step.rows.map(r=>r.slice()),to=r+(which==='up'?-1:1);if(to<0||to>=rows.length)return;
          [rows[r],rows[to]]=[rows[to],rows[r]];tool.checks={};refresh({rows,tool});
        } else if(which==='duplicate'){tool.checks={};refresh({rows:[...step.rows.map(r=>r.slice()),step.rows[r].slice()],tool});}
        else if(which==='remove') {
          if(!confirm('Delete this record? Its previous approved artifact remains in history.'))return;
          tool.checks={};refresh({rows:step.rows.filter((_,i)=>i!==r),tool});
        } else if(which==='merge') {
          const indices=[...document.querySelectorAll('[data-merge]:checked')].map(el=>Number(el.dataset.merge));
          const rows=M.mergeRows(step.rows,indices);if(!confirm('Merge selected records? Conflicting values are retained; review the canonical record before approval.'))return;
          tool.checks={};refresh({rows,tool});
        } else if(which==='add-lane-card'||which==='lane') {
          const lane=which==='lane'?prompt('Name this group / category:'):el.dataset.lane;if(lane===null||!String(lane).trim()&&which==='lane')return;
          const row=config.columns.map(()=>'');row[config.editor.groupColumn]=lane;refresh({rows:[...step.rows,row]});
        } else if(which==='import')importWorkspace();
        else if(which==='apply-import') {
          const mapping=[...document.querySelectorAll('[data-map-col]')].map(el=>Number(el.value)),indices=[...document.querySelectorAll('[data-source-row]:checked')].map(el=>Number(el.dataset.sourceRow));
          if(!indices.length)throw Error('Select at least one incoming record.');
          if(mapping.every(c=>c<0))throw Error('Map at least one source column.');
          refresh({rows:[...step.rows,...M.mapRows(config.columns,selectedInput,mapping,indices)]});toast('Mapped records appended. Complete the unmapped cells before approval.');
        } else if(which==='close-dialog')document.querySelector('#artifact-dialog').innerHTML='';
        else if(which==='preview')document.querySelector('#artifact-dialog').innerHTML=`<section class="mapping-dialog"><h3>Live draft artifact</h3>${button('close-dialog','Close')}<pre class="draft-preview">${esc(M.markdown(config,step))}</pre></section>`;
        else if(which==='download')textDownload(flow.slug+'-step-'+(index+1)+'.md',M.markdown(config,step),'text/markdown');
        else if(which==='save-scenario') {
          const name=document.querySelector('#scenario-name').value.trim();if(!name)throw Error('Name the scenario first.');
          tool.scenarios.push({name,fields:{...step.fields},rows:step.rows.map(r=>r.slice())});refresh({tool});
        } else if(which==='load-scenario') {
          if(!confirm('Restore this scenario’s input values and records? Later approvals will need review.'))return;
          refresh({fields:tool.scenarios[r].fields,rows:tool.scenarios[r].rows});
        } else if(which==='remove-scenario'){tool.scenarios.splice(r,1);refresh({tool});}
        else if(which==='set-slot') {
          const date=document.querySelector('#slot-date').value,time=document.querySelector('#slot-time').value;
          if(!date||!time)throw Error('Choose both a date and a time.');
          const f=config.fields.find(f=>/Meeting date|Scheduled local/.test(f.label));
          refresh({fields:{...step.fields,[f.label]:date+' '+time}});
        } else if(which==='framework') {
          const names=step.fields['Qualification framework']==='BANT'?['Budget','Authority','Need','Timeline']:['Metrics','Economic buyer','Decision criteria','Decision process','Identified pain','Champion','Competition'];
          refresh({rows:[...step.rows,...names.filter(n=>!step.rows.some(r=>r[0].toLowerCase()===n.toLowerCase())).map(n=>[n,'','',''])]});
        } else if(which==='sign') {
          if(confirm('Record a SIMULATED signature only? This has no legal effect.'))refresh({fields:{...step.fields,[el.dataset.label]:'Simulated signed'}});
        } else if(which==='add-node') {
          const n={id:M.uid('node'),title:config.editor.kind==='prototype'?'New screen':'New activity',body:'',kind:config.editor.kind==='prototype'?'Screen':'Activity',x:40+(tool.nodes.length%3)*270,y:35+(Math.floor(tool.nodes.length/3)%3)*170};
          tool.nodes.push(n);ui.selected=n.id;refresh({tool});
        } else if(which==='from-records') {
          if(!step.rows.length)throw Error('Add or import records first.');
          if(tool.nodes.length&&!confirm('Replace the drawing with nodes from records? Existing diagram connections will be removed.'))return;
          const next=M.fromRows(config,step.rows);ui.selected=next.nodes[0]?.id;refresh({tool:{...tool,nodes:next.nodes,edges:[]}});
        } else if(which==='remove-node') {
          if(confirm('Delete this node and all its connections?'))refresh({tool:M.removeNode(tool,el.dataset.id)});
        } else if(which==='connect') {
          refresh({tool:M.connect(tool,document.querySelector('#edge-from').value,document.querySelector('#edge-to').value,document.querySelector('#edge-label').value)});
        } else if(which==='remove-edge'){tool.edges=tool.edges.filter(e=>e.id!==el.dataset.id);refresh({tool});}
        else if(which==='download-svg')textDownload(flow.slug+'-design.svg',M.svg(tool),'image/svg+xml');
        else if(which==='run'||which==='restart'){ui.running=true;ui.screen=tool.nodes[0]?.id||'';rerender();}
        else if(which==='stop'){ui.running=false;rerender();}
        else if(which==='navigate-screen'){ui.screen=el.dataset.id;rerender();}
      } catch(error){toast(error.message);}
    }
    const root=document.querySelector('.artifact-tool');if(!root)return;
    root.addEventListener('click',e=>{const el=e.target.closest('[data-tool-action]');if(el){e.preventDefault();action(el);}});
    root.querySelectorAll('[data-board-move]').forEach(el=>el.addEventListener('change',()=>{collect();rerender();}));
    root.querySelectorAll('[data-node]').forEach(el=>{
      let origin=null,moved=false;
      el.addEventListener('click',()=>{if(moved)return;collect();ui.selected=el.dataset.node;rerender();});
      el.addEventListener('pointerdown',e=>{if(e.button!==0)return;origin={x:e.clientX,y:e.clientY,left:parseFloat(el.style.left),top:parseFloat(el.style.top)};moved=false;el.setPointerCapture(e.pointerId);});
      el.addEventListener('pointermove',e=>{if(!origin)return;const dx=e.clientX-origin.x,dy=e.clientY-origin.y;if(Math.abs(dx)+Math.abs(dy)>4)moved=true;if(moved){el.style.left=Math.max(0,Math.min(780,origin.left+dx))+'px';el.style.top=Math.max(0,Math.min(480,origin.top+dy))+'px';}});
      el.addEventListener('pointerup',()=>{if(!origin)return;origin=null;if(moved){collect();const tool=cloneTool(step.tool),n=tool.nodes.find(n=>n.id===el.dataset.node);n.x=parseFloat(el.style.left);n.y=parseFloat(el.style.top);ui.selected=n.id;refresh({tool});}});
      el.addEventListener('pointercancel',()=>{origin=null;rerender();});
    });
    root.addEventListener('input',updateLive);
    updateLive();
  }
  function updateLive() {
    window.SlateHelp.enhance();
    const search=document.querySelector('#evidence-search');
    if(search){let count=0;document.querySelectorAll('[data-search-text]').forEach(card=>{const text=[...card.querySelectorAll('[data-row]')].map(el=>el.value).join(' ').toLowerCase();card.hidden=!text.includes(search.value.toLowerCase());if(!card.hidden)count++;});document.querySelector('#evidence-count').textContent=count+' matching records';document.querySelector('#evidence-empty').hidden=count>0;}
    const count=document.querySelector('#note-count');if(count){const text=document.querySelector(`[data-note-page="${ui.page}"] [data-field]`)?.value||'';count.textContent=`${text.trim()?text.trim().split(/\s+/).length:0} words · Plain text · Saved with this step`;}
    const preview=document.querySelector('#message-preview');if(preview)preview.innerHTML=[...document.querySelectorAll('[data-field]')].map(el=>`<section><h4>${esc(el.dataset.field)}</h4><p>${esc(el.value||'Not written yet')}</p></section>`).join('');
    const calendar=document.querySelector('#calendar-preview');if(calendar){const fields=[...document.querySelectorAll('[data-field]')],time=fields.find(el=>/Meeting date|Scheduled local/.test(el.dataset.field))?.value||'Not scheduled',zone=fields.find(el=>/timezone/i.test(el.dataset.field))?.value||'Timezone needed';calendar.innerHTML=`<div class="calendar-date">${esc(time.split(' ')[0])}</div><div><strong>${esc(time.split(' ')[1]||'Choose a time')}</strong><p>${esc(zone)}</p><span class="badge">LOCAL SCHEDULE ONLY</span></div>`;}
  }
  function artifactSupplement(tool) {
    if(!tool)return '';
    return `${tool.nodes?.length?`<details open><summary>Created design / prototype · ${tool.nodes.length} nodes, ${tool.edges.length} connections</summary><div class="saved-diagram">${M.svg(tool)}</div><div class="artifact-fields">${tool.nodes.map(n=>`<dl><dt>${esc(n.title)}</dt><dd>${esc(n.body)}</dd></dl>`).join('')}</div></details>`:''}${tool.scenarios?.length?`<details><summary>Saved scenarios · ${tool.scenarios.length}</summary>${tool.scenarios.map(s=>`<h4>${esc(s.name)}</h4><pre class="source-text">${esc(JSON.stringify(s.fields,null,2))}</pre>`).join('')}</details>`:''}${Object.keys(tool.checks||{}).length?`<p class="help">${Object.values(tool.checks).filter(Boolean).length} local record reviews marked.</p>`:''}`;
  }
  window.ArtifactEditors={render,bind,collectTool,updateLive,artifactSupplement,types};
})();