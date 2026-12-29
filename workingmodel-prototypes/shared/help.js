/* Slate field help: delegated hover/focus/tap, shared across all artifact views. */
(function () {
  'use strict';
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let sequence=0,active=null,panel=null,closeTimer,pinned=false;
  function icon(label,text,example='') {
    if(!text)return '';
    // Role-button span keeps the existing label/input markup valid: no second labelable control.
    const id='slate-help-trigger-'+(++sequence);
    return `<span id="${id}" class="field-help" role="button" tabindex="0" aria-label="Help: ${esc(label)}" aria-expanded="false" data-help-label="${esc(label)}" data-help-text="${esc(text)}" ${example!==''?`data-help-example="${esc(example)}"`:''}>?</span>`;
  }
  function forStep(stage,step){return window.SLATE_HELP?.[String(stage)]?.[String(step)];}
  const toolFields={
    'Title':'The name shown on the selected node or screen. Make it descriptive enough to identify its role in the design.',
    'Type':'The role of the node: activity, decision, system, person or prototype screen. It labels the design but does not execute that activity.',
    'Screen content / description':'The text displayed when this prototype screen is opened. It describes the local demonstration screen, not a deployed application.',
    'Description / owner / evidence':'What the selected design node does, who owns it and the source supporting it. Keep assumptions explicit.',
    'X':'Horizontal position of the node on the design canvas, from 0 to 780 pixels. Change it here or drag the node.',
    'Y':'Vertical position of the node on the design canvas, from 0 to 480 pixels. Change it here or drag the node.',
    'From':'The source node of this explicit connection. The direction runs from this node to the selected destination.',
    'To':'The destination node receiving this connection or prototype action.',
    'Button label':'The text of the clickable action that navigates from one prototype screen to another.',
    'Relationship / handoff label':'What passes between the two nodes or how they influence one another. Connections are entered by a human, not inferred automatically.',
    'Scenario name':'A name identifying a saved set of the current calculator inputs and records, such as Base or Conservative. Restoring it replaces the current inputs.',
    'Local date':'The calendar date to combine with the selected local time and named timezone. No external booking is made.',
    'Local time':'The clock time in the specified timezone, not an automatically converted UTC time. Use this time copies it into the schedule field.',
    'Expansion destination':'The approved re-entry point for this expansion: Stage 4 for a new pain hypothesis or Stage 5 for opportunity assessment. It must match the final step decision.'
  };
  function enhance(root=document) {
    root.querySelectorAll('.field-label').forEach(label=>{
      const name=label.textContent.trim();
      if(!label.querySelector('.field-help')&&toolFields[name])label.insertAdjacentHTML('beforeend',icon(name,toolFields[name]));
    });
  }
  function metric(label) {
    if(label.includes('weighted score / 5'))return 'The sum of each criterion score multiplied by its weight, divided by the sum of weights. Higher is better; this is a comparison, not verified market evidence.';
    if(label.includes('equal-weight mean / 5'))return 'The arithmetic mean of the recorded 1–5 criterion scores. Each included criterion contributes equally; higher is better.';
    return ({
      'Estimated annual effort cost (EUR)':'People affected × hours per person per week × loaded hourly cost × working weeks. This estimates the cost of current effort, not guaranteed cash savings.',
      'Expected revenue (EUR)':'Deal value × win probability ÷ 100. A probability-weighted forecast, not booked or guaranteed revenue.',
      'Gross margin (%)':'(Deal value − delivery cost) ÷ deal value × 100. This is an estimated gross margin before pursuit costs, not total net profit.',
      'Risk-adjusted contribution less pursuit cost (EUR)':'(Deal value − delivery cost) × win probability ÷ 100 − pursuit cost. It estimates pursuit attractiveness under your assumptions.',
      'Estimated delivery cost with contingency (EUR)':'Engineering days × daily cost × (1 + contingency ÷ 100). A delivery cost estimate, not the customer price.',
      'Estimated first-year ROI (%)':'(Annual benefit estimate − first-year price) ÷ first-year price × 100. The estimate depends on a valid baseline and achievable benefits; zero cost does not define meaningful ROI.',
      'Discounted price (EUR)':'List price × (1 − discount ÷ 100). The proposed price after discount, before any additional charges not entered here.',
      'Active adoption (%)':'Active users ÷ licensed users × 100. Measures use in the recorded period, not depth or quality of use. Zero licensed users provides no meaningful rate.',
      'Hours recovered per week':'Baseline weekly hours − current weekly hours on the same scope. Negative values mean effort increased.',
      'Annualized capacity value (EUR)':'Recovered weekly hours × loaded hourly cost × working weeks. It values time capacity and does not automatically represent cash saved.',
      'Illustrative health index (equal-weight average)':'The average of the adoption, value and sentiment scores (0–100). This illustrative index must be checked against actual usage and customer evidence.'
    })[label]||'A calculated result based on this artifact’s entered values. Review its inputs and assumptions before using it in a decision.';
  }
  function ensurePanel() {
    if(panel)return panel;
    panel=document.createElement('div');panel.id='slate-help-tooltip';panel.className='slate-tooltip';panel.setAttribute('role','tooltip');panel.hidden=true;document.body.append(panel);
    panel.addEventListener('pointerenter',()=>clearTimeout(closeTimer));
    panel.addEventListener('pointerleave',()=>{if(!pinned&&document.activeElement!==active)queueClose();});
    return panel;
  }
  function hide() {
    clearTimeout(closeTimer);
    if(active){active.removeAttribute('aria-describedby');active.setAttribute('aria-expanded','false');}
    if(panel)panel.hidden=true;
    active=null;pinned=false;
  }
  function position() {
    if(!active?.isConnected){hide();return;}
    const r=active.getBoundingClientRect(),gap=9,margin=10;
    const w=panel.offsetWidth,h=panel.offsetHeight;
    const left=Math.max(margin,Math.min(r.left,window.innerWidth-w-margin));
    let top=r.bottom+gap;
    if(top+h>window.innerHeight-margin)top=r.top-h-gap;
    top=Math.max(margin,Math.min(top,window.innerHeight-h-margin));
    panel.style.left=left+'px';panel.style.top=top+'px';
  }
  function show(el) {
    clearTimeout(closeTimer);if(active!==el){hide();active=el;}
    const box=ensurePanel();
    box.replaceChildren();
    const title=document.createElement('strong');title.textContent=el.dataset.helpLabel;
    const p=document.createElement('p');p.textContent=el.dataset.helpText;
    box.append(title,p);
    if(el.dataset.helpExample){const sample=document.createElement('p');sample.className='help-example';sample.textContent='Illustrative example: '+el.dataset.helpExample;box.append(sample);}
    box.hidden=false;el.setAttribute('aria-describedby',box.id);el.setAttribute('aria-expanded','true');position();
  }
  function queueClose(){clearTimeout(closeTimer);closeTimer=setTimeout(hide,180);}
  const target=e=>e.target instanceof Element?e.target.closest('.field-help'):null;
  document.addEventListener('pointerover',e=>{const el=target(e);if(el)show(el);});
  document.addEventListener('pointerout',e=>{const el=target(e);if(el&&active===el&&!el.contains(e.relatedTarget)&&!pinned&&document.activeElement!==el)queueClose();});
  document.addEventListener('focusin',e=>{const el=target(e);if(el)show(el);});
  document.addEventListener('focusout',e=>{if(active&&target(e)===active&&!pinned)queueClose();});
  document.addEventListener('click',e=>{
    const el=target(e);
    if(el){e.preventDefault();e.stopPropagation();if(active===el&&pinned)hide();else{show(el);pinned=true;}}
    else if(panel&&!panel.contains(e.target))hide();
  },true);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){hide();return;}
    const el=target(e);if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();el.click();}
  },true);
  window.addEventListener('resize',hide);
  window.addEventListener('hashchange',hide);
  document.addEventListener('scroll',e=>{if(panel&&!panel.contains(e.target))hide();},true);
  new MutationObserver(()=>{if(active&&!active.isConnected)hide();}).observe(document.body,{childList:true,subtree:true});
  window.SlateHelp={icon,forStep,metric,hide,enhance};
})();