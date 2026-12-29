const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const sandbox={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'shared','help-data.js'),'utf8'),sandbox);
const help=sandbox.window.SLATE_HELP;
const folders=fs.readdirSync(root).filter(n=>/^\d\d-/.test(n));

test('all 105 outputs, 280 fields and 442 record columns have meaningful help',()=>{
  let steps=0,fields=0,columns=0;
  for(const folder of folders){
    const context={window:{}};
    vm.runInNewContext(fs.readFileSync(path.join(root,folder,'workflow.js'),'utf8'),context);
    const f=context.window.WORKFLOW;
    for(const s of f.steps){
      steps++;
      assert.ok(s.outputHelp.includes(s.output));
      assert.ok(s.outputHelp.includes(s.owner));
      assert.ok(s.recordsHelp.includes(s.columns[0]));
      const shared=help[f.number][s.number];
      assert.equal(shared.output,s.outputHelp);
      for(const field of s.fields){
        fields++;assert.ok(field.help.length>60,field.label);
        assert.notEqual(field.help,field.example);
        assert.equal(shared.fields[field.label],field.help);
      }
      assert.equal(s.columns.length,s.columnHelp.length);
      s.columns.forEach((c,i)=>{columns++;assert.ok(s.columnHelp[i].length>45,c);assert.equal(shared.columns[c],s.columnHelp[i]);});
    }
  }
  assert.equal(steps,105);assert.equal(fields,280);assert.equal(columns,442);
});
test('requested brainstorming explanations describe meaning, not merely sample answers',()=>{
  const f=help[1][2].fields;
  assert.match(f['Framing angles'],/lenses/);
  assert.match(f['Framing angles'],/industry/);
  assert.match(f['Exploration boundary'],/scope/);
  assert.match(f['Exploration boundary'],/not the final shortlist/);
  assert.match(help[1][5].columns.Weight,/total 100/);
  assert.match(help[12][5].columns['Low risk / 5'],/higher value means lower/);
});
test('all application pages load shared help before renderers; source files remain separate',()=>{
  for(const folder of folders){
    const html=fs.readFileSync(path.join(root,folder,'index.html'),'utf8');
    assert.ok(html.includes('help-data.js'));
    assert.ok(html.indexOf('help.js')<html.indexOf('artifact-editors.js'));
    assert.ok(html.indexOf('help.js')<html.indexOf('shared/app.js'));
  }
});