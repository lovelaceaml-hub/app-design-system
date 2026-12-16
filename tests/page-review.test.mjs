import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,copyFileSync,writeFileSync,readFileSync,rmSync,symlinkSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {prepare,render,validateWeb} from '../skill/build-polished-apps/assets/page-review/build.mjs';

const sample=fileURLToPath(new URL('../skill/build-polished-apps/assets/page-review/example/',import.meta.url));
function setup(t) {
  const root=mkdtempSync(join(tmpdir(),'design-sample-'));
  t.after(()=>rmSync(root,{recursive:true,force:true}));
  for(const sampleFile of ['before.html','after.html','review.json']) copyFileSync(join(sample,sampleFile),join(root,sampleFile));
  const file=join(root,'review.json'), output=join(root,'viewer.html');
  const data=JSON.parse(readFileSync(file));
  const save=()=>writeFileSync(file,JSON.stringify(data));
  return {file,root,output,data,save};
}
test('a fresh project or a changed design starts a different review',async t=>{
  const {file,root,output,data,save}=setup(t);
  const original=await render(file,output);
  const source=readFileSync(output,'utf8');
  assert.equal(original.pages,2);
  assert.match(source,/connect-src 'none'/);
  assert.doesNotMatch(source,/lv-zion-duties|Worship Duty|firebaseio\.com|B\. Adam|serviceWorker\.register/);
  save(); assert.equal(prepare(file).revision,original.revision);
  const project=data.project;
  data.project='different-product';save();
  assert.notEqual(prepare(file).revision,original.revision);
  data.project=project;save();
  writeFileSync(join(root,'after.html'),'<html><head></head><body>Changed layout</body></html>');
  assert.notEqual(prepare(file).revision,original.revision);
});
test('reject duplicate approvals, remote sources, escapes and non-sample manifests',async t=>{
  const {file,root,data,save}=setup(t);
  data.sampleOnly=false;save();assert.throws(()=>prepare(file),/sampleOnly/);
  data.sampleOnly=true;
  data.pages[1].id=data.pages[0].id;save();assert.throws(()=>prepare(file),/unique/);
  data.pages[1].id='fixed';
  data.pages[0].before='https://example.com/';save();assert.throws(()=>prepare(file),/relative/);
  symlinkSync(join(sample,'before.html'),join(root,'external.html'));
  data.pages[0].before='external.html';save();assert.throws(()=>prepare(file),/under the manifest/);
  data.pages[0].before='before.html';save();
  await assert.rejects(render(file,join(root,'before.html')),/separate/);
});
test('sync configuration must match a dedicated test workspace',t=>{
  const {root}=setup(t);
  const file=join(root,'sample.json');
  const sample={projectId:'demo-review',appId:'sample',apiKey:'sample',databaseURL:'https://demo-review-default-rtdb.firebaseio.com',
    authDomain:'demo-review.firebaseapp.com',domain:'demo-review--trial-abc.web.app',tenantId:'example'};
  const write=delta=>writeFileSync(file,JSON.stringify({...sample,...delta}));
  write({});assert.deepEqual(validateWeb(file),sample);
  for(const patch of [{domain:'demo-review.web.app'},{projectId:'real-site'},{tenantId:''},
    {databaseURL:'https://other.firebaseio.com'},{private_key:'should never be in a web build'}]){
    write(patch);assert.throws(()=>validateWeb(file));
  }
});
