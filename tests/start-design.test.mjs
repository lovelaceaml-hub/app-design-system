import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,mkdirSync,readFileSync,writeFileSync,symlinkSync,readdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {initialize} from '../skill/build-polished-apps/scripts/start-design.mjs';

function fixture(t){
  const d=mkdtempSync(join(tmpdir(),'design-project-'));
  t.after(()=>rmSync(d,{recursive:true,force:true}));
  return d;
}

test('the starter runs through the shared skill path and leaves a portable first brief',t=>{
  const root=fixture(t),app=join(root,'A different app');
  mkdirSync(app);
  const link=join(root,'linked-skill');
  symlinkSync(fileURLToPath(new URL('../skill/build-polished-apps/',import.meta.url)),link);
  const run=(...flags)=>JSON.parse(execFileSync(process.execPath,[join(link,'scripts/start-design.mjs'),app,...flags],{cwd:root,encoding:'utf8'}));
  assert.equal(run('--dry-run').created.length,9);
  assert.deepEqual(readdirSync(app),[]);
  const first=run();
  assert.equal(first.created.length,9);
  assert.match(readFileSync(join(app,'AGENTS.md'),'utf8'),/Start interface work with `design-pass` and use one intake/);
  for(const file of first.created){
    const body=readFileSync(join(app,file),'utf8');
    assert.doesNotMatch(body,/lv-zion-duties|worship-duty-app|firebaseio\.com|@gmail\.com|\/Users\/anthony/);
    if(['AGENTS.md','docs/PRODUCT-BRIEF.md','docs/DESIGN.md'].includes(file)){
      const md=body.match(/\]\(([^)]+FIRST-DRAFT\.md)\)/);
      assert.ok(md);
      assert.equal(join(app,dirname(file),md[1]),join(app,'docs/design/FIRST-DRAFT.md'));
    }
  }
  assert.deepEqual(run().created,[]);
});

test('existing project rules, style, approvals and brief survive every run',t=>{
  const dir=fixture(t);
  mkdirSync(join(dir,'docs/design'),{recursive:true});
  const existing={'AGENTS.md':'Existing instructions','DESIGN-LOCK.md':'Review A only',
    'docs/DESIGN.md':'Approved direction','docs/PRODUCT-BRIEF.md':'Primary workflow',
    'docs/design/first-draft.css':'main { color: purple }'};
  for(const [f,body] of Object.entries(existing)) writeFileSync(join(dir,f),body);
  initialize(dir);
  initialize(dir);
  for(const [f,body] of Object.entries(existing)) assert.equal(readFileSync(join(dir,f),'utf8'),body);
});

test('a linked documentation tree cannot modify another workspace',t=>{
  const from=fixture(t),target=fixture(t);
  symlinkSync(target,join(from,'docs'));
  assert.throws(()=>initialize(from),/project-local/);
  assert.deepEqual(readdirSync(target),[]);
  assert.deepEqual(readdirSync(from),['docs']);
});
