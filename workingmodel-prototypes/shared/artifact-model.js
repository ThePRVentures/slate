/* Artifact-specific data operations: plain JSON, no DOM or external services. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ArtifactModel = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const clone = v => JSON.parse(JSON.stringify(v));
  const empty = () => ({ nodes: [], edges: [], checks: {}, scenarios: [] });
  const uid = prefix => prefix+'-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);
  function valid(tool) {
    if (tool === undefined) return true; // Previous saved workspaces migrate without data loss.
    if (!tool || !Array.isArray(tool.nodes) || !Array.isArray(tool.edges) || !tool.checks ||
        typeof tool.checks !== 'object' || Array.isArray(tool.checks) || !Array.isArray(tool.scenarios)) return false;
    const ids = new Set();
    for (const n of tool.nodes) {
      if (!n || typeof n.id !== 'string' || ids.has(n.id) || typeof n.title !== 'string' ||
          typeof n.body !== 'string' || typeof n.kind !== 'string' ||
          !Number.isFinite(n.x) || !Number.isFinite(n.y) || n.x<0 || n.x>780 || n.y<0 || n.y>480) return false;
      ids.add(n.id);
    }
    return tool.edges.every(e => e && typeof e.id === 'string' && ids.has(e.from) && ids.has(e.to) && e.from !== e.to && typeof e.label === 'string') &&
      new Set(tool.edges.map(e=>e.id)).size === tool.edges.length &&
      Object.values(tool.checks).every(v=>typeof v==='boolean') &&
      tool.scenarios.every(s=>s && typeof s.name==='string' && s.fields && typeof s.fields==='object' &&
        !Array.isArray(s.fields) && Object.values(s.fields).every(v=>typeof v==='string') && Array.isArray(s.rows) &&
        s.rows.every(r=>Array.isArray(r)&&r.every(c=>typeof c==='string')));
  }
  function fromRows(config, rows) {
    const tool=empty();
    const titleColumn = config.workspace.includes('Architecture') ? 1 : config.workspace.includes('process mapper') ? 1 : 0;
    tool.nodes=rows.map((r,i)=>({id:uid('node'),title:r[titleColumn]||`Item ${i+1}`,kind:config.editor.kind==='prototype'?'Screen':'Activity',
      body:config.columns.map((c,j)=>c+': '+r[j]).join('\n'),x:40+(i%3)*270,y:35+Math.floor(i/3)%3*170}));
    // Relationships are deliberately NOT inferred from row order. A human draws them.
    return tool;
  }
  function connect(tool, from, to, label) {
    if (from===to) throw new Error('Choose two different nodes.');
    if (!tool.nodes.some(n=>n.id===from)||!tool.nodes.some(n=>n.id===to)) throw new Error('Both endpoints must exist.');
    if (!label.trim()) throw new Error('Name the relationship, handoff or action.');
    if (tool.edges.some(e=>e.from===from&&e.to===to&&e.label===label.trim())) throw new Error('That connection already exists.');
    return {...clone(tool),edges:[...clone(tool.edges),{id:uid('edge'),from,to,label:label.trim()}]};
  }
  function removeNode(tool,id) {
    return {...clone(tool),nodes:tool.nodes.filter(n=>n.id!==id),edges:tool.edges.filter(e=>e.from!==id&&e.to!==id)};
  }
  function mergeRows(rows,indices) {
    const selected=[...new Set(indices)].sort((a,b)=>a-b);
    if(selected.length<2||selected.some(i=>!Number.isInteger(i)||i<0||i>=rows.length)) throw new Error('Select at least two records to merge.');
    const first=selected[0];
    const merged=rows[first].map((_,c)=>[...new Set(selected.map(i=>rows[i][c]).filter(Boolean))].join(' | '));
    // Keep all conflicting values. The human must choose a canonical value explicitly.
    return rows.flatMap((r,i)=>i===first?[merged]:selected.includes(i)?[]:[clone(r)]);
  }
  function mapRows(columns,input,mapping,indices) {
    if(!input||!Array.isArray(input.rows)) throw new Error('No incoming records are available.');
    return indices.map(i=>columns.map((_,c)=>Number.isInteger(mapping[c])&&mapping[c]>=0?String(input.rows[i]?.[mapping[c]]??''):''));
  }
  function formula(stage,index) {
    return ({'4:3':'People × hours/person/week × hourly cost × working weeks',
      '10:3':'People × hours/person/week × hourly cost × working weeks',
      '5:3':'Expected revenue = deal value × win probability. Contribution = (value − delivery cost) × probability − pursuit cost.',
      '12:3':'Engineering days × daily cost × (1 + contingency ÷ 100)',
      '14:1':'First-year ROI = (annual benefit − first-year price) ÷ first-year price × 100',
      '15:2':'Active users ÷ licensed users × 100',
      '15:3':'(Baseline hours − current hours) × hourly cost × working weeks'})[`${stage}:${index}`] || 'Calculated from the explicit inputs below; no external assumptions are added.';
  }
  function markdown(config,step) {
    const lines=[`# ${config.editor?.title||config.workspace}`,'','> Local draft / simulated artifact. Not an approval or verified external result.',''];
    for(const [k,v] of Object.entries(step.fields)) lines.push('## '+k,'',v||'(Not entered)','');
    lines.push('## Records','');
    step.rows.forEach((r,i)=>{lines.push(`### Record ${i+1}`,...r.map((v,c)=>`- ${config.columns[c]}: ${v}`),'');});
    lines.push('## Working notes','',step.notes||'','');
    if(step.tool?.nodes.length) {
      lines.push('## Diagram / prototype nodes','');
      step.tool.nodes.forEach(n=>lines.push(`### ${n.title}`,n.body,''));
      lines.push('## Explicit connections','');
      step.tool.edges.forEach(e=>lines.push(`- ${step.tool.nodes.find(n=>n.id===e.from)?.title} → ${step.tool.nodes.find(n=>n.id===e.to)?.title}: ${e.label}`));
    }
    return lines.join('\n');
  }
  function svg(tool) {
    const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 680" role="img" aria-label="User-created artifact diagram"><defs><marker id="tip" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#5b65ae"/></marker></defs><rect width="1040" height="680" fill="#f5f7ff"/>${tool.edges.map(e=>{
      const a=tool.nodes.find(n=>n.id===e.from),b=tool.nodes.find(n=>n.id===e.to);
      return `<path d="M${a.x+110} ${a.y+55} L${b.x+110} ${b.y+55}" stroke="#5b65ae" stroke-width="2" marker-end="url(#tip)"/><text x="${(a.x+b.x)/2+110}" y="${(a.y+b.y)/2+40}" fill="#384467" font-size="13">${esc(e.label)}</text>`;
    }).join('')}${tool.nodes.map(n=>`<g><title>${esc(n.title+'\n'+n.body)}</title><rect x="${n.x}" y="${n.y}" width="220" height="110" rx="10" fill="white" stroke="#9babe1"/><text x="${n.x+12}" y="${n.y+25}" fill="#65728e" font-size="12">${esc(n.kind)}</text><text x="${n.x+12}" y="${n.y+52}" fill="#24324a" font-size="15">${esc(n.title.slice(0,26))}</text><text x="${n.x+12}" y="${n.y+78}" fill="#65728e" font-size="11">${esc(n.body.slice(0,32))}</text></g>`).join('')}</svg>`;
  }
  return {empty,valid,uid,fromRows,connect,removeNode,mergeRows,mapRows,formula,markdown,svg};
});