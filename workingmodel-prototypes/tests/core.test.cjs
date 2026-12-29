const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const C = require('../shared/core.js');
const root = path.resolve(__dirname, '..');
const flows = fs.readdirSync(root).filter(n => /^\d\d-/.test(n)).sort().map(n => {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root,n,'workflow.js'),'utf8'),sandbox);
  return JSON.parse(JSON.stringify(sandbox.window.WORKFLOW));
});
function prepared(flow, through=6) {
  const state=C.createState(flow); C.setIncoming(state,C.makeDemoInput(flow));
  for(let i=0;i<=through;i++) {
    C.seedStep(flow,state,i);
    C.saveStep(flow,state,i,{decision:flow.steps[i].choices[0],checked:true,rationale:'Reviewed fictional example against source guidance.'});
    assert.deepEqual(C.approve(flow,state,i),[],`${flow.number}/${i+1}`);
  }
  return state;
}
test('15 source-aligned applications cover 105 distinct step workspaces',()=>{
  assert.equal(flows.length,15);
  const names=flows.flatMap(f=>f.steps.map(s=>s.workspace));
  assert.equal(names.length,105); assert.equal(new Set(names).size,105);
  for(const f of flows) {
    assert.equal(f.steps.length,7);
    assert.equal(f.source,fs.readFileSync(path.join(root,'..','workingmodel',f.sourceFile),'utf8').replace(/\r\n/g,'\n'));
    for(const s of f.steps) {
      assert.ok(s.output&&s.input&&s.owner&&s.activities.length&&s.sourceLine);
      assert.ok(s.examples.every(r=>r.length===s.columns.length));
      assert.ok(s.fields.length>=1);
    }
  }
});
for(const flow of flows) {
  test(`Stage ${flow.number}: all seven example paths approve, carry actual inputs, publish and restore`,()=>{
    const state=prepared(flow);
    assert.equal(C.validateState(flow,state),true);
    assert.equal(C.validateState(flow,JSON.parse(JSON.stringify(state))),true);
    for(let i=1;i<7;i++) {
      assert.deepEqual(state.steps[i].artifact.inputSnapshot.fields,state.steps[i-1].artifact.fields);
      assert.deepEqual(state.steps[i].artifact.inputSnapshot.rows,state.steps[i-1].artifact.rows);
      assert.equal(state.steps[i].artifact.lineage.length,i+1);
    }
    const published=C.publish(flow,state);
    assert.equal(published.bundle.length,7); assert.ok(state.published);
    assert.equal(published.simulated,true);
  });
  test(`Stage ${flow.number}: drafts, missing inputs and review gates do not auto-approve`,()=>{
    const state=C.createState(flow);
    assert.ok(C.gateErrors(flow,state,0).length>=4);
    C.seedStep(flow,state,1);
    C.saveStep(flow,state,1,{checked:true,decision:flow.steps[1].choices[0],rationale:'Review'});
    assert.ok(C.approve(flow,state,1).some(e=>e.includes('earlier steps')));
    assert.throws(()=>C.publish(flow,state),/Approve all seven/);
  });
  test(`Stage ${flow.number}: upstream edits invalidate downstream approvals without deleting records`,()=>{
    const state=prepared(flow); C.publish(flow,state);
    const rows=C.clone(state.steps[6].rows);
    C.saveStep(flow,state,0,{notes:'Changed upstream constraints'});
    assert.equal(state.steps[0].status,'draft');
    assert.ok(state.steps.slice(1).every(s=>s.status==='stale'));
    assert.deepEqual(state.steps[6].rows,rows); assert.equal(state.published,null);
    assert.throws(()=>C.publish(flow,state));
    C.approve(flow,state,0);
    assert.ok(state.history.some(h=>h.event==='Previous artifact revision'));
  });
}
test('cross-stage handoff carries the complete seven-artifact bundle',()=>{
  let previous=null;
  for(const flow of flows) {
    const state=prepared(flow);
    if(previous) {
      C.setIncoming(state,previous);
      for(let i=0;i<7;i++) assert.deepEqual(C.approve(flow,state,i),[]);
      assert.equal(state.steps[0].artifact.inputSnapshot.stage,flow.number-1);
    }
    previous=C.publish(flow,state);
  }
  assert.equal(previous.stage,15);
});
test('weighted score validates weights, score bounds and computes transparent average',()=>{
  const flow=flows[0],state=prepared(flow,4);
  assert.equal(C.metrics(flow,state.steps[4],4)['EU mid-market logistics · weighted score / 5'],4.05);
  state.steps[4].rows[0][3]='0';
  assert.ok(C.gateErrors(flow,state,4).some(e=>e.includes('weights')));
  state.steps[4].rows[0][2]='9';
  assert.ok(C.gateErrors(flow,state,4).some(e=>e.includes('between 1 and 5')));
});
test('commercial, impact, cost, ROI, adoption and realized-value calculations',()=>{
  const cases=[[4,3,'Estimated annual effort cost (EUR)',138000],[5,3,'Expected revenue (EUR)',12000],
    [5,3,'Risk-adjusted contribution less pursuit cost (EUR)',3500],
    [12,3,'Estimated delivery cost with contingency (EUR)',18000],
    [14,2,'Discounted price (EUR)',45600],[15,2,'Active adoption (%)',80],
    [15,3,'Annualized capacity value (EUR)',73600]];
  for(const [n,i,label,value] of cases) {
    const state=prepared(flows[n-1],i);assert.equal(C.metrics(flows[n-1],state.steps[i],i)[label],value);
  }
});
test('contact permission and suppression are hard gates',()=>{
  const flow=flows[5],state=prepared(flow,3);
  state.steps[3].fields['Compliance review']='Blocked';
  assert.ok(C.gateErrors(flow,state,3).some(e=>e.includes('compliance')));
  state.steps[3].fields['Compliance review']='Approved for simulation';
  state.steps[3].rows[0][5]='Yes';
  assert.ok(C.gateErrors(flow,state,3).some(e=>e.includes('Suppressed')));
});
test('unsubscribes cannot advance and a stop decision records a held outcome',()=>{
  const flow=flows[6],state=prepared(flow,5);
  C.saveStep(flow,state,5,{fields:{...state.steps[5].fields,'Reply classification':'Unsubscribe'}});
  assert.ok(C.gateErrors(flow,state,5).some(e=>e.includes('Only interested')));
  C.saveStep(flow,state,5,{decision:'Stop'});
  assert.deepEqual(C.approve(flow,state,5),[]);assert.equal(state.steps[5].status,'hold');
  assert.ok(C.gateErrors(flow,state,6).some(e=>e.includes('earlier steps')));
});
test('disqualified engagement and rejected pains cannot advance',()=>{
  const engagement=prepared(flows[7],5);engagement.steps[5].fields.Outcome='Disqualify';
  assert.ok(C.gateErrors(flows[7],engagement,5).some(e=>e.includes('disqualified')));
  const pain=prepared(flows[9],2);pain.steps[2].fields['Pain status']='Rejected';
  assert.ok(C.gateErrors(flows[9],pain,2).some(e=>e.includes('Rejected')));
});
test('concessions, final approvals and both simulated signatures are gates',()=>{
  const flow=flows[13],state=prepared(flow);
  state.steps[4].fields['Concession requires reapproval']='Yes';
  assert.ok(C.gateErrors(flow,state,4).some(e=>e.includes('reapproval')));
  state.steps[5].fields['Final approval']='Pending';
  assert.ok(C.gateErrors(flow,state,5).some(e=>e.includes('legal/finance')));
  state.steps[6].fields['Customer signature']='Pending';
  assert.ok(C.gateErrors(flow,state,6).some(e=>e.includes('Both simulated')));
});
test('invalid backup shapes are rejected and ordinary user text remains plain data',()=>{
  const flow=flows[0],state=prepared(flow);
  assert.equal(C.validateState(flow,{schema:1}),false);
  assert.equal(C.validateState(flows[1],state),false);
  state.steps[0].rows=[['bad width']];assert.equal(C.validateState(flow,state),false);
  const safe=prepared(flow);C.saveStep(flow,safe,0,{notes:'<script>alert(1)</script>'});
  assert.equal(safe.steps[0].notes,'<script>alert(1)</script>');
});
test('meeting booking, rehearsal QA and backup artifact structures are validated',()=>{
  const booking=prepared(flows[7],1);
  booking.steps[1].fields['Booking state']='Proposed';
  assert.ok(C.gateErrors(flows[7],booking,1).some(e=>e.includes('Confirm the meeting')));
  const qa=prepared(flows[12],2);qa.steps[2].rows[0][3]='Fail';
  assert.ok(C.gateErrors(flows[12],qa,2).some(e=>e.includes('QA criteria')));
  const backup=prepared(flows[0]);backup.steps[0].artifact.lineage={bad:true};
  assert.equal(C.validateState(flows[0],backup),false);
  const badHistory=prepared(flows[0]);badHistory.history=[null];
  assert.equal(C.validateState(flows[0],badHistory),false);
});