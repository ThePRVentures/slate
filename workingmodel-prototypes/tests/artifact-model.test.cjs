const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const M=require('../shared/artifact-model.js');
const C=require('../shared/core.js');
const root=path.resolve(__dirname,'..');
const flows=fs.readdirSync(root).filter(n=>/^\d\d-/.test(n)).sort().map(n=>{
  const sandbox={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,n,'workflow.js'),'utf8'),sandbox);
  return JSON.parse(JSON.stringify(sandbox.window.WORKFLOW));
});
test('all 105 steps explicitly select an artifact editor and domain-specific instructions',()=>{
  assert.equal(flows.flatMap(f=>f.steps).length,105);
  const kinds=new Set();
  for(const f of flows)for(const s of f.steps){assert.ok(s.editor.title&&s.editor.instructions.length>40);kinds.add(s.editor.kind);}
  assert.equal(kinds.size,16);
  assert.equal(flows[11].steps[2].editor.kind,'canvas');
  assert.equal(flows[12].steps[1].editor.kind,'prototype');
  assert.equal(flows[7].steps[4].editor.kind,'notebook');
});
test('diagrams preserve content and do not fabricate relationships',()=>{
  const config=flows[11].steps[2],tool=M.fromRows(config,config.examples);
  assert.equal(tool.nodes.length,3);assert.equal(tool.edges.length,0);assert.equal(M.valid(tool),true);
  assert.equal(tool.nodes[0].title,'Invoice extractor');
  const connected=M.connect(tool,tool.nodes[0].id,tool.nodes[1].id,'Structured invoice');
  assert.equal(connected.edges.length,1);assert.equal(tool.edges.length,0);
  assert.throws(()=>M.connect(connected,tool.nodes[0].id,tool.nodes[1].id,'Structured invoice'),/already exists/);
  assert.throws(()=>M.connect(tool,tool.nodes[0].id,tool.nodes[0].id,'Loop'),/different/);
  assert.throws(()=>M.connect(tool,'missing',tool.nodes[0].id,'Broken'),/exist/);
  assert.equal(M.removeNode(connected,tool.nodes[0].id).edges.length,0);
});
test('record mapping uses selected real upstream cells, never guessed values',()=>{
  const input={columns:['Company','Domain','Source'],rows:[['A','a.example','Directory'],['B','b.example','Registry']]};
  assert.deepEqual(M.mapRows(['Name','Evidence','Notes'],input,[0,2,-1],[1]),[['B','Registry','']]);
});
test('merging retains all contradictory evidence and rejects invalid selection',()=>{
  const rows=[['Acme','a.example','Directory'],['ACME Ltd','a.example','Registry'],['Other','o.example','Search']];
  const merged=M.mergeRows(rows,[0,1]);
  assert.deepEqual(merged,[['Acme | ACME Ltd','a.example','Directory | Registry'],['Other','o.example','Search']]);
  assert.equal(rows.length,3);assert.throws(()=>M.mergeRows(rows,[2]),/at least two/);
});
test('tool edits invalidate approvals and propagate through artifact snapshots',()=>{
  const flow=flows[11],state=C.createState(flow);C.setIncoming(state,C.makeDemoInput(flow));
  for(let i=0;i<7;i++){C.seedStep(flow,state,i);C.saveStep(flow,state,i,{decision:'Advance',checked:true,rationale:'Reviewed'});assert.deepEqual(C.approve(flow,state,i),[]);}
  const tool=M.connect(state.steps[2].tool,state.steps[2].tool.nodes[0].id,state.steps[2].tool.nodes[1].id,'Invoice payload');
  C.saveStep(flow,state,2,{tool});assert.equal(state.steps[3].status,'stale');
  assert.deepEqual(C.approve(flow,state,2),[]);
  assert.equal(state.steps[2].artifact.tool.edges[0].label,'Invoice payload');
  assert.deepEqual(C.approve(flow,state,3),[]);
  assert.equal(state.steps[3].artifact.inputSnapshot.tool.edges.length,1);
  assert.equal(C.validateState(flow,JSON.parse(JSON.stringify(state))),true);
});
test('old workspaces without tool data remain readable; malformed tool data is rejected',()=>{
  const flow=flows[0],state=C.createState(flow);state.steps.forEach(s=>delete s.tool);
  assert.equal(C.validateState(flow,state),true);
  state.steps[0].tool={nodes:'not an array'};assert.equal(C.validateState(flow,state),false);
  const t=M.empty();t.nodes=[{id:'a',title:'a',kind:'Activity',body:'x',x:NaN,y:10}];assert.equal(M.valid(t),false);
  assert.throws(()=>C.saveStep(flow,state,0,{tool:t}),/invalid/);
});
test('SVG escapes HTML/XML content; Markdown includes actual design and notes',()=>{
  const config=flows[12].steps[1],tool=M.fromRows(config,config.examples);
  tool.nodes[0].title='<script>alert(1)</script>';
  const svg=M.svg(tool);assert.ok(svg.includes('&lt;script&gt;'));assert.ok(!svg.includes('<script>'));
  const text=M.markdown(config,{fields:{Scope:'Custom scope'},rows:[config.examples[0]],notes:'A real local note',tool});
  assert.ok(text.includes('Custom scope'));assert.ok(text.includes('A real local note'));assert.ok(text.includes('Diagram / prototype nodes'));
});
test('record edits clear obsolete review checkmarks',()=>{
  const flow=flows[0],state=C.createState(flow);C.seedStep(flow,state,5);
  const tool=M.empty();tool.checks['row-0']=true;C.saveStep(flow,state,5,{tool});
  assert.equal(state.steps[5].tool.checks['row-0'],true);
  C.saveStep(flow,state,5,{rows:[['New claim','Issue','High','Investigate','Pending']]});
  assert.deepEqual(state.steps[5].tool.checks,{});
});