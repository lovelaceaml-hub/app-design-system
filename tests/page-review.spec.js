const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const kit='../skill/build-polished-apps/assets/page-review/';
test('a second project can compare, point, revise, undo, resume and isolate versions',async ({page},info)=>{
  const {render}=await import(kit+'build.mjs');
  const file=info.outputPath('review.html');
  fs.mkdirSync(path.dirname(file),{recursive:true});
  const manifest=path.join(__dirname,kit,'example/review.json');
  await render(manifest,file);
  const problems=[];
  page.on('pageerror',e=>problems.push(e.name));
  await page.route(/^https?:/,r=>{problems.push('external request');return r.abort()});
  await page.goto(pathToFileURL(file).href);
  const ready=id=>expect(page.locator('body')).toHaveAttribute('data-ready',id);
  await ready('booking');
  for(const [width,height] of [[320,640],[375,812],[667,375],[820,1024],[1440,900],[390,844]]){
    await page.setViewportSize({width,height});
    await expect.poll(()=>page.evaluate(()=>{
      const [a,b]=[...document.querySelectorAll('.stage')].map(s=>s.getBoundingClientRect());
      return document.documentElement.scrollWidth<=innerWidth+1 && a.right<b.left && b.right<=innerWidth+1 && a.width>=140;
    })).toBe(true);
  }
  const after=page.frameLocator('#new iframe'),before=page.frameLocator('#old iframe');
  // Locator coordinates inside a scaled frame are in the unscaled CSS viewport.
  await expect.poll(()=>page.locator('#new .stage').evaluate(f=>Math.round(f.getBoundingClientRect().width))).toBe(182);
  for(const panel of [before,after]) await expect.poll(()=>panel.locator('html').evaluate(()=>innerWidth)).toBe(390);
  const point=await after.getByRole('button',{name:'Reserve'}).evaluate(el=>{
    const r=el.getBoundingClientRect();
    return [(r.x+r.width/2)/innerWidth,(r.y+r.height/2)/innerHeight];
  });
  const frame=await page.locator('#new .stage').boundingBox();
  const x=frame.x+frame.width*point[0], y=frame.y+frame.height*point[1];
  if(info.project.use.hasTouch) await page.touchscreen.tap(x,y);
  else await page.mouse.click(x,y);
  await expect(before.getByRole('status')).toHaveText('Room reserved');
  await page.locator('[data-mode=before]').click();
  await page.locator('#approve').click();
  await expect(page.locator('#done')).toHaveText('0/2');
  await expect(after.getByRole('status')).toHaveText('Room reserved');
  await page.locator('#approve').click();
  await ready('long-title');
  await page.locator('#undo').click();await ready('booking');
  await expect(page.locator('#done')).toHaveText('0/2');
  await page.locator('#adjust').click();
  await page.selectOption('#spacing','tight');
  await page.selectOption('#corners','square');
  await page.locator('#pick').click();
  await page.locator('#aim').click({position:{x:94,y:124}});
  await expect(page.locator('#point')).toContainText('% across');
  await page.fill('#comment','Keep both actions visible.');
  await page.locator('#save').click();await ready('long-title');
  await page.reload();await ready('long-title');
  await page.locator('#approve').click();
  await expect(page.locator('#review')).toBeVisible();
  await expect(page.locator('#checklist small')).toContainText('Keep both actions visible.');
  await page.selectOption('#filter','change');
  await page.locator('#checklist button').click();
  await ready('booking');
  await expect(after.getByRole('button',{name:'Reserve'})).toHaveCSS('border-radius','4px');
  await page.locator('#reopen').click();
  await expect(page.locator('#done')).toHaveText('1/2');
  await page.locator('#undo').click();await ready('booking');
  await expect(page.locator('#done')).toHaveText('2/2');
  // Load a different project at the same URL, with the same item IDs.
  const alt=info.outputPath('another.json');
  const spec=JSON.parse(fs.readFileSync(manifest));
  spec.project='another-project';
  for(const name of ['before.html','after.html']) fs.copyFileSync(path.join(path.dirname(manifest),name),info.outputPath(name));
  fs.writeFileSync(alt,JSON.stringify(spec));
  await render(alt,file);
  await page.reload();await ready('booking');
  await expect(page.locator('#done')).toHaveText('0/2');
  await render(manifest,file);
  await page.reload();await ready('booking');
  await expect(page.locator('#done')).toHaveText('2/2');
  expect(problems).toEqual([]);
});
