const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const path=require('node:path');

test('the starting stylesheet fits long content, with predictable pairs and no effects outside the prototype',async ({page})=>{
  const css=fs.readFileSync(path.join(__dirname,'../skill/build-polished-apps/assets/first-draft/first-draft.css'),'utf8');
  await page.setContent(`<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1">
    <style>body{margin:0}${css}</style></head><body>
    <button id="existing" data-action>Outside</button>
    <main data-design-start><div data-form>
      <div data-row-heading><h1>Studio reservations and equipment rentals</h1><button data-tool aria-label="Search" title="Search">S</button></div>
      <div data-choices><button>Morning</button><button>Afternoon</button><button>Evening and weekends</button><button>Other</button></div>
      <p>Alexandria Fernandes Weston and the Riverside Community Orchestra</p>
      <div data-pair><button data-action="primary" type="submit">Reserve</button><button data-action>Decline</button></div>
    </div></main></body></html>`);
  await expect(page.locator('#existing')).not.toHaveCSS('min-height','44px');
  const widths=[320,360,375,390,393,412,430,480,568,640,641,767,768,820,899,900,1024,1180,1280,1440,1920];
  for (const width of widths){
    await page.setViewportSize({width,height:900});
    for (const scale of [100,200]){
      const result=await page.evaluate(scale=>{
        document.documentElement.style.fontSize=scale+'%';
        const main=document.querySelector('main');
        main.dataset.theme=scale===200?'dark':'light';
        const all=s=>Array.from(document.querySelectorAll(s));
        const box=e=>e.getBoundingClientRect();
        const buttons=all('main button');
        const peers=all('[data-pair] > button').map(box);
        const choices=all('[data-choices] button').map(box);
        const rows=choices.map(b=>choices.filter(c=>Math.abs(c.y-b.y)<1).length);
        return {
          overflow:document.documentElement.scrollWidth>innerWidth+1,
          clipped:buttons.some(b=>b.scrollWidth>b.clientWidth+1 || b.scrollHeight>b.clientHeight+1),
          small:buttons.some(b=>box(b).height<44 || box(b).width<44),
          uneven:peers[0].height!==peers[1].height || new Set(rows).size!==1,
          overlap:buttons.some((a,i)=>buttons.slice(i+1).some(b=>{
            const l=box(a),r=box(b);
            return Math.min(l.right,r.right)>Math.max(l.left,r.left)+1 && Math.min(l.bottom,r.bottom)>Math.max(l.top,r.top)+1;
          }))
        };
      },scale);
      expect(Object.values(result).some(Boolean),`${width}px at ${scale}% ${JSON.stringify(result)}`).toBe(false);
    }
  }
});
