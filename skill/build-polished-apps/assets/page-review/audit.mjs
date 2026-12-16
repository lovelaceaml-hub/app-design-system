// node audit.mjs review.html [chromium|firefox|webkit] [optional widths separated by commas]
// Runs offline. The report includes baseline evidence, but only After fails the run.
import {pathToFileURL,fileURLToPath} from 'node:url';
import path from 'node:path';
import {createRequire} from 'node:module';

export const widths=[320,360,375,390,393,412,430,480,568,640,641,767,768,820,899,900,1024,1180,1280,1440,1920];
export function inspectLayout() {
  const findings=new Set(), rect=e=>e.getBoundingClientRect();
  const rendered=e=>e.getClientRects().length && getComputedStyle(e).visibility!=='hidden' && !e.closest('[hidden],[inert]');
  const identify=e=>e.id||e.dataset.reviewAction||e.getAttribute('aria-label')||e.innerText?.trim().slice(0,44)||e.tagName;
  const all=selector=>[...document.querySelectorAll(selector)].filter(rendered);
  const buttons=all('button,summary,[role=button],a[data-review-button],input[type=submit],input[type=button]');
  const overlap=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>1 && Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1;
  if(document.documentElement.scrollWidth>innerWidth+1) findings.add('Horizontal page overflow');
  const headings=all('h1,[role=heading][aria-level="1"]').map(e=>e.textContent.trim());
  if(new Set(headings).size<headings.length) findings.add('Repeated page title');
  for(const [i,b] of buttons.entries()) {
    const r=rect(b), name=identify(b);
    if(r.width<43.5||r.height<43.5) findings.add('Check touch area: '+name);
    if(r.left< -1 || r.right>innerWidth+1 || b.scrollWidth>b.clientWidth+1 || b.scrollHeight>b.clientHeight+1)
      findings.add('Clipped or overflowing action: '+name);
    const x=r.left+r.width/2,y=r.top+r.height/2;
    if(y>=0 && y<innerHeight && x>=0 && x<innerWidth && !b.matches(':disabled') && getComputedStyle(b).pointerEvents!=='none'){
      const hit=document.elementFromPoint(x,y);
      if(hit && !b.contains(hit) && !hit.contains(b)) findings.add('Covered action: '+name);
    }
    for(const other of buttons.slice(i+1)) if(!b.contains(other) && !other.contains(b) && overlap(r,rect(other)))
      findings.add('Overlapping actions: '+name+' / '+identify(other));
  }
  const groups=all('[data-review-group]');
  for(const group of groups) {
    const siblings=buttons.filter(b=>b.closest('[data-review-group]')===group);
    if(group.scrollWidth>group.clientWidth+1) findings.add('Scrollable action group: '+identify(group));
    const rows=[];
    for(const item of siblings.map(rect).sort((a,b)=>a.top-b.top)) {
      const row=rows.find(other=>Math.min(other.bottom,item.bottom)-Math.max(other.top,item.top)>1);
      if(row) row.count++;
      else rows.push({top:item.top,bottom:item.bottom,count:1});
    }
    if(rows.length>1 && rows.at(-1).count===1 && rows.some(r=>r.count>1)) findings.add('Orphaned final action: '+identify(group));
    if(group.dataset.reviewGroup==='mixed') continue;
    const shapes=siblings.map(b=>[Math.round(rect(b).height),getComputedStyle(b).borderRadius].join('/'));
    if(new Set(shapes).size>1) findings.add('Uneven peer actions: '+identify(group));
  }
  return {width:innerWidth,buttons:buttons.length,groups:groups.length,findings:[...findings]};
}
export async function audit(file,engine='chromium',extra=[]) {
  const {chromium,firefox,webkit}=createRequire(import.meta.url)('@playwright/test');
  const browser=await ({chromium,firefox,webkit})[engine].launch(
    engine==='chromium' && process.env.REVIEW_CHROME ? {executablePath:process.env.REVIEW_CHROME}:{});
  const errors=[], checks=[];
  try {
    const page=await browser.newPage({viewport:{width:1440,height:960},reducedMotion:'reduce',serviceWorkers:'block'});
    page.on('pageerror',e=>errors.push(e.message.slice(0,125)));
    await page.route(/^https?:/,r=>{errors.push('Unexpected external request');return r.abort()});
    await page.goto(pathToFileURL(path.resolve(file)).href);
    const ids=await page.locator('#screen option').evaluateAll(options=>options.map(o=>o.value));
    if(!ids.length) throw Error('No pages in review');
    for(const id of ids) {
      await page.evaluate(id=>navigate(id),id);
      await page.waitForFunction(id=>document.body.dataset.ready===id,id,{timeout:15000});
      for(const [type,theme] of [[16,'light'],[32,'dark']]) {
        for(const width of new Set([...widths,...extra])) {
          if(!Number.isInteger(width)||width<240||width>5000) throw Error('Invalid viewport');
          await page.evaluate(({width,type,theme})=>{
            const select=document.querySelector('#size');
            if(![...select.options].some(o=>o.value===String(width)))select.add(new Option(width,width));
            select.value=width;
            document.querySelector('#type').value=type;
            document.querySelector('#theme').value=theme;
            size(); display();
          },{width,type,theme});
          // Sandboxed subframes can throttle animation callbacks. Settle the
          // visible host and check the actual CSS viewport before measuring.
          await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
          const results=[];
          for(const f of await page.locator('.stage iframe').elementHandles()) {
            const frame=await f.contentFrame();
            await frame.waitForFunction(({width,theme,type})=>innerWidth===width && document.documentElement.dataset.theme===theme &&
              parseFloat(document.documentElement.style.fontSize)===type && document.fonts.status==='loaded',{width,theme,type},{timeout:5000,polling:40});
            results.push(await frame.evaluate(inspectLayout));
          }
          if(results.length!==2)throw Error('Need both versions');
          checks.push({id,width,type,theme,before:results[0],after:results[1]});
        }
      }
    }
    return {engine,errors,checks,failed:checks.filter(row=>row.after.findings.length).length};
  } finally {await browser.close();}
}
if(process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const result=await audit(process.argv[2],process.argv[3],process.argv[4]?.split(',').map(Number));
  console.log(JSON.stringify(result,null,2));
  if(result.failed||result.errors.length)process.exitCode=1;
}
