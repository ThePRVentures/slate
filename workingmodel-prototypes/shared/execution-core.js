/* Pure dependency resolution and manual progress. Browser + Node. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.ExecutionCore=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const blank=()=>({checks:{},references:[],draft:{tool:'',title:'',url:'',result:''}});
  function safeURL(value){
    try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)&&!u.username&&!u.password?u.href:'';}catch{return '';}
  }
  function valid(data){
    if(data===undefined)return true;
    return !!data&&typeof data==='object'&&!!data.checks&&!Array.isArray(data.checks)&&typeof data.checks==='object'&&
      (data.draft===undefined||(data.draft&&['tool','title','url','result'].every(k=>typeof data.draft[k]==='string')))&&
      Object.values(data.checks).every(v=>typeof v==='boolean')&&Array.isArray(data.references)&&
      data.references.every(r=>r&&['id','tool','title','url','result','at'].every(k=>typeof r[k]==='string')&&(!r.url||safeURL(r.url)))&&
      new Set(data.references.map(r=>r.id)).size===data.references.length;
  }
  function walk(artifact,stage,step,depth=0){
    if(!artifact||depth>25)return null;
    if(artifact.stage===stage&&artifact.step===step)return artifact;
    for(const a of artifact.bundle||[]){const found=walk(a,stage,step,depth+1);if(found)return found;}
    return walk(artifact.inputSnapshot,stage,step,depth+1);
  }
  function inspect(spec,state,flow,readState,manifest){
    let artifact=null,status='missing',origin='',sourceState=null;
    if(spec.kind==='local'){
      const saved=state.steps[spec.step-1];artifact=saved.artifact;
      status=artifact?(saved.status==='approved'?'approved':saved.status==='hold'?'hold':'stale'):saved.status==='draft'?'draft':'missing';
      origin=`This workflow · Step ${spec.step}`;
    }else if(spec.kind==='entry'){
      artifact=state.incoming;origin='Accepted lifecycle input';
      if(artifact){
        status='example';
        if(artifact.slug){
          sourceState=readState(artifact.slug);
          status=sourceState?.published && sourceState.published.at===artifact.acceptedPublishedAt &&
            Array.isArray(sourceState.steps) && sourceState.steps.every(s=>s.status==='approved')?'accepted':'stale';
        }
      }
    }else{
      artifact=walk(state.incoming,spec.stage,spec.step);origin='Accepted upstream bundle';
      const meta=manifest.find(m=>m.number===spec.stage);
      sourceState=meta?readState(meta.slug):null;
      if(artifact){
        const saved=sourceState?.steps?.[spec.step-1];
        status=saved?.status==='approved'&&saved.artifact?.approvedAt===artifact.approvedAt?'accepted':'stale';
      }else if(sourceState?.steps?.[spec.step-1]?.artifact){
        artifact=sourceState.steps[spec.step-1].artifact;origin='Other workflow in this browser — reference only';
        status=sourceState.steps[spec.step-1].status==='approved'?'reference':'stale';
      }
    }
    const values=artifact?.fields||{};
    const missingFields=spec.fields.filter(k=>!String(values[k]??'').trim());
    const missingColumns=spec.columns.filter(c=>!artifact?.columns?.includes(c));
    const rows=artifact?.rows||[];
    const missingCells=spec.columns.filter(c=>{
      const col=artifact?.columns?.indexOf(c)??-1;
      return col>=0&&(!rows.length||rows.some(r=>!String(r[col]??'').trim()));
    });
    const available=['approved','accepted'].includes(status);
    return {...spec,artifact,status,origin,missingFields,missingColumns,missingCells,
      ready:available&&!missingFields.length&&!missingColumns.length&&!missingCells.length};
  }
  function resolve(flow,state,index,readState=()=>null,manifest=[]){
    return (flow.steps[index].execution?.inputs||[]).map(s=>inspect(s,state,flow,readState,manifest));
  }
  function copySummary(input){
    if(!input?.artifact)throw Error('This source has no recorded output yet.');
    return `INPUT REFERENCE: ${input.origin}\n${input.artifact.title} · revision ${input.artifact.revision||1} · ${input.status}\n`+
      Object.entries(input.artifact.fields||{}).map(([k,v])=>k+': '+v).join('\n');
  }
  return {blank,valid,safeURL,walk,resolve,copySummary};
});