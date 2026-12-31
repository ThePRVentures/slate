const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const C=require('../shared/core.js'),X=require('../shared/execution-core.js');
const root=path.resolve(__dirname,'..');
const flows=fs.readdirSync(root).filter(n=>/^\d\d-/.test(n)).sort().map(n=>{
  const s={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,n,'workflow.js'),'utf8'),s);return s.window.WORKFLOW;
});
const t={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'shared/manual-tools.js'),'utf8'),t);
const tools=t.window.SLATE_TOOLS,manifest=flows.map(f=>({slug:f.slug,number:f.number}));
function complete(flow){
  const state=C.createState(flow);C.setIncoming(state,C.makeDemoInput(flow));
  for(let i=0;i<7;i++){C.seedStep(flow,state,i);C.saveStep(flow,state,i,{decision:flow.steps[i].choices[0],checked:true,rationale:'Reviewed sample'});assert.deepEqual(C.approve(flow,state,i),[]);}
  return state;
}
test('105 distinct manual contracts contain own procedure, tools and exact upstream field requirements',()=>{
  const ids=new Set(),actions=new Set();let count=0;
  for(const f of flows)for(const s of f.steps){
    const e=s.execution;count++;ids.add(e.id);actions.add(e.actions.join('|'));
    assert.ok(e.actions.length>=4&&e.completion&&e.supplies&&e.inputs.length);
    assert.ok(e.tools.length&&e.tools.every(k=>tools[k]));
    for(const d of e.inputs){
      assert.ok(d.fields.length&&d.purpose&&d.title);
      if(d.kind==='local'){
        assert.ok(d.step<s.number);
        assert.deepEqual(d.fields,f.steps[d.step-1].fields.map(x=>x.label));
        assert.deepEqual(d.columns,f.steps[d.step-1].columns);
      }
    }
    if(s.number>1)assert.ok(e.inputs.some(d=>d.kind==='local'&&d.step===s.number-1));
  }
  assert.equal(count,105);assert.equal(ids.size,105);assert.equal(actions.size,105);
});
test('missing, draft, stale and approved inputs are distinct; non-adjacent data resolves',()=>{
  const f=flows[0],s=C.createState(f);
  assert.equal(X.resolve(f,s,4).find(x=>x.id==='step-3').status,'missing');
  C.seedStep(f,s,2);assert.equal(X.resolve(f,s,4).find(x=>x.id==='step-3').status,'draft');
  const done=complete(f),before=X.resolve(f,done,4).find(x=>x.id==='step-3');
  assert.equal(before.status,'approved');assert.equal(before.ready,true);
  assert.equal(before.artifact.fields['Distinct segment definition'],done.steps[2].fields['Distinct segment definition']);
  C.saveStep(f,done,2,{notes:'Different segmentation'});
  const after=X.resolve(f,done,4).find(x=>x.id==='step-3');
  assert.equal(after.status,'stale');assert.equal(after.ready,false);
});
test('accepted entry checks published version; examples do not pretend to supply required fields',()=>{
  const first=complete(flows[0]),artifact=C.publish(flows[0],first),second=C.createState(flows[1]);
  C.setIncoming(second,{...artifact,acceptedPublishedAt:first.published.at});
  const resolve=()=>X.resolve(flows[1],second,0,()=>first,manifest)[0];
  assert.equal(resolve().status,'accepted');assert.equal(resolve().ready,true);
  const detached=C.createState(flows[1]);C.setIncoming(detached,{...artifact});
  assert.equal(X.resolve(flows[1],detached,0,()=>null,manifest)[0].status,'stale');
  C.saveStep(flows[0],first,0,{notes:'New strategy'});assert.equal(resolve().status,'stale');
  C.setIncoming(second,C.makeDemoInput(flows[1]));
  assert.equal(resolve().status,'example');assert.ok(resolve().missingFields.length);assert.equal(resolve().ready,false);
});
test('Stage 9 and 10 require original hypotheses; reference-only data never becomes accepted automatically',()=>{
  const origin=complete(flows[3]);
  for(const f of [flows[8],flows[9]]){
    const state=C.createState(f);
    let input=X.resolve(f,state,0,()=>origin,manifest).find(x=>x.id==='original-pains');
    assert.equal(input.status,'reference');assert.equal(input.ready,false);
    origin.steps[6].status='stale';
    input=X.resolve(f,state,0,()=>origin,manifest).find(x=>x.id==='original-pains');assert.equal(input.status,'stale');
    origin.steps[6].status='approved';
  }
});
test('manual reference edits persist to artifacts and invalidate downstream approvals',()=>{
  const f=flows[0],s=complete(f),manual=X.blank();
  manual.checks['0']=true;
  manual.references.push({id:'ref-1',tool:'docs',title:'Reviewed brief',url:'https://example.com/brief',result:'Human-created sample output',at:'2026-12-27T00:00:00Z'});
  C.saveStep(f,s,0,{manual});assert.equal(s.steps[1].status,'stale');
  assert.deepEqual(C.approve(f,s,0),[]);assert.deepEqual(s.steps[0].artifact.manual.references,manual.references);
  assert.equal(C.validateState(f,JSON.parse(JSON.stringify(s))),true);
  const legacy=C.createState(f);legacy.steps.forEach(x=>delete x.manual);assert.equal(C.validateState(f,legacy),true);
});
test('safe external URLs, malformed references, and incomplete source fields are handled',()=>{
  assert.equal(X.safeURL('javascript:alert(1)'), '');assert.equal(X.safeURL('https://user:pw@example.com'), '');
  assert.equal(X.safeURL('file:///C:/secret'),'');assert.equal(X.safeURL('https://example.com'), 'https://example.com/');
  const f=flows[0],s=complete(f);s.steps[2].artifact.fields['Distinct segment definition']='';
  const d=X.resolve(f,s,3).find(x=>x.id==='step-3');assert.equal(d.ready,false);assert.ok(d.missingFields.includes('Distinct segment definition'));
  assert.equal(X.valid({checks:{},references:[{url:'javascript:alert(1)'}]}),false);
});