// The sample never receives review notes, credentials, or storage access.
(()=>{
  const {generation,role,scenario}=null/*SAMPLE_CONFIG*/;
  const root=document.documentElement;
  Object.assign(root.dataset,{role,scenario});
  const send=message=>parent.postMessage({...message,generation},'*');
  const style=document.createElement('style');
  document.head.append(style);
  let marked;
  function unpin(){marked?.removeAttribute('data-review-item');marked=null;}
  addEventListener('message',e=>{
    const m=e.data;
    if(e.source!==parent||m?.generation!==generation) return;
    if(m.kind==='display') {
      const {spacing,font,corners}=m.adjustments;
      const scale=font==='large'?1.125:font==='small' ? 0.9375 : 1;
      const gap=spacing==='tight'?8:20;
      const radius=corners==='square'?4:12;
      root.style.colorScheme=m.theme;
      root.dataset.theme=m.theme;
      root.style.fontSize=m.type*scale+'px';
      style.textContent=[
        spacing && `:root{--review-gap:${gap}px!important} [data-review-panel]{padding:${gap}px!important} [data-review-group]{gap:${gap}px!important}`,
        corners && `button:not([data-review-icon]),[data-review-button]{border-radius:${radius}px!important}`,
        m.overlay && 'body:after{position:fixed;inset:0;pointer-events:none;content:"";background:linear-gradient(90deg,#956aff28 1px,transparent 1px),linear-gradient(#956aff28 1px,transparent 1px);background-size:8px 8px;z-index:99999} :is(button,a,input,select,textarea,summary){outline:1px solid #11957e!important}',
        '[data-review-item]{outline:3px solid #9962de!important;outline-offset:1px}'
      ].filter(Boolean).join('\n');
    }
    if(m.kind==='point') {
      unpin();
      const node=document.elementFromPoint(m.x*innerWidth,m.y*innerHeight);
      marked=node?.closest('button,a,input,select,textarea,summary,[aria-label],label,h1,h2,h3,p,[data-review-panel]');
      marked?.setAttribute('data-review-item','');
      const name=marked?.getAttribute('aria-label')||marked?.name||marked?.textContent||'Page area';
      const label=name.trim().replace(/\s+/g,' ').slice(0,60)+' ('+Math.round(m.x*100)+'% across, '+Math.round(m.y*100)+'% down)';
      send({kind:'point',label});
    }
    if(m.kind==='tap'){
      const control=document.elementFromPoint(m.x*innerWidth,m.y*innerHeight)
        ?.closest('button,summary,[data-review-action],input,textarea,select');
      if(control && !control.disabled){
        control.focus();
        if(control.dataset.reviewAction)send({kind:'mirror',key:control.dataset.reviewAction});
        control.click();
      }
    }
    if(m.kind==='unpin') unpin();
    if(m.kind==='mirror') {
      const other=[...document.querySelectorAll('[data-review-action]')].find(el=>el.dataset.reviewAction===m.key);
      if(other && !other.disabled) other.click();
    }
  });
  addEventListener('click',e=>{
    if(e.target.closest('a[href]')&&!e.target.closest('a[href^="#"]')) e.preventDefault();
    const action=e.target.closest('[data-review-action]');
    if(e.isTrusted && action)send({kind:'mirror',key:action.dataset.reviewAction});
  },true);
  addEventListener('submit',e=>e.preventDefault(),true);
  const dimensions=()=>send({kind:'ready',width:innerWidth,pixelRatio:devicePixelRatio});
  addEventListener('resize',dimensions);
  addEventListener('load',dimensions,{once:true});
})();
