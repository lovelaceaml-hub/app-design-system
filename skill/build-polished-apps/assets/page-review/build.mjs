// node build.mjs manifest.json output.html [private-review-web-config.json]
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
const read=name=>fs.readFileSync(path.join(dir,name),'utf8');
const encode=value=>JSON.stringify(value).replaceAll('<','\\u003c');
const id=/^[a-z][a-z0-9_-]{0,62}$/;
const validId=x=>typeof x==='string' && id.test(x) && !(x in Object.prototype);
function text(value,max=100) {
  if(typeof value!=='string'||!value.trim()||value.length>max) throw Error('Provide a short, nonempty label or note.');
  return value.trim();
}
function documentFor(source,ext) {
  let html;
  if(ext==='html') {
    html=source.toString('utf8');
    if(!/<head>/i.test(html) || /<base\b|<meta[^>]+http-equiv\s*=\s*["']?refresh|<(?:iframe|object|embed)\b/i.test(html))
      throw Error('Expected standalone HTML with an explicit <head> and no embedded documents or redirects.');
    if(!/^\s*(?:<!doctype html>\s*)?<html[^>]*>\s*<head>/i.test(html)) throw Error('Place <head> first so the sandbox policy applies before content.');
  } else {
    if(!['png','jpg','jpeg','webp'].includes(ext)) throw Error('Use self-contained HTML or PNG, JPEG or WebP exports.');
    const mime=ext==='jpg'?'jpeg':ext;
    html=`<!doctype html><html><head><style>body{margin:0}img{display:block;width:100%;height:auto}</style></head><body><img alt="Design export" src="data:image/${mime};base64,${source.toString('base64')}"></body></html>`;
  }
  const policy=`<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'">`;
  return html.replace(/<head>/i,()=>'<head>'+policy+'<script>'+read('sample.js')+'</script>');
}
export function prepare(input) {
  const {project,title,pages,sampleOnly}=JSON.parse(fs.readFileSync(input,'utf8'));
  if(!validId(project)||sampleOnly!==true||!Array.isArray(pages)||!pages.length) throw Error('Provide a project slug, sampleOnly true and at least one page.');
  const root=path.dirname(fs.realpathSync(input));
  const files=[], paths=new Map(), ids=new Set();
  function file(name) {
    if(typeof name!=='string'||path.isAbsolute(name)||name.includes('://')) throw Error('Use a relative sample path.');
    const resolved=fs.realpathSync(path.resolve(root,name));
    if(!resolved.startsWith(root+path.sep)||resolved===fs.realpathSync(input)) throw Error('Samples must live under the manifest directory.');
    if(!paths.has(resolved)) {
      paths.set(resolved,files.length);
      files.push(documentFor(fs.readFileSync(resolved),path.extname(resolved).slice(1).toLowerCase()));
    }
    return paths.get(resolved);
  }
  const items=pages.map(({id,role='reviewer',scenario='sample',group='Pages',title,note,before,after})=>{
    if(![id,role,scenario].every(validId)||ids.has(id)) throw Error('Check unique page IDs, roles and scenario slugs.');
    ids.add(id);
    return {id,role,scenario,group:text(group),title:text(title),note:text(note,420),before:file(before),after:file(after)};
  });
  const payload={project,title:text(title,60),pages:items,files};
  return {payload, revision:createHash('sha256').update(encode(payload)).digest('hex').slice(0,12),sources:[fs.realpathSync(input),...paths.keys()]};
}
export function validateWeb(input) {
  const c=JSON.parse(fs.readFileSync(input,'utf8'));
  const fields=['appId','apiKey','projectId','databaseURL','authDomain','domain','tenantId'];
  if(Object.keys(c).length!==fields.length||!fields.every(k=>typeof c[k]==='string' && c[k].length)||
    !/^[a-z][a-z0-9-]+-(review|test)$/.test(c.projectId) ||
    c.databaseURL!=='https://'+c.projectId+'-default-rtdb.firebaseio.com' ||
    c.authDomain!==c.projectId+'.firebaseapp.com' ||
    !/^[a-z0-9-]+--[a-z0-9-]+\.web\.app$/.test(c.domain) ||
    !/^[\w-]+$/.test(c.tenantId))
    throw Error('Use a dedicated US review database, restricted tenant and exact Firebase preview hostname.');
  return c;
}
export async function render(input,output,webFile) {
  const {payload,revision,sources}=prepare(input);
  if(webFile) sources.push(fs.realpathSync(webFile));
  if(!output?.endsWith('.html')||fs.existsSync(output)&&(fs.lstatSync(output).isSymbolicLink()||sources.includes(fs.realpathSync(output)))) throw Error('Choose a separate HTML output file.');
  let html=read('viewer.html')
    .replace('/*FEEDBACK_STYLES*/',()=>read('feedback.css'))
    .replace('<!--FEEDBACK-->',()=>read('feedback.html'))
    .replace('/*FEEDBACK_SCRIPT*/',()=>read('feedback.js').replace('__REVISION__',revision));
  if(webFile) {
    const config=validateWeb(webFile);
    const {build}=createRequire(import.meta.url)('esbuild');
    const sdk=await build({entryPoints:[path.join(dir,'cloud.mjs')],platform:'browser',bundle:true,format:'iife',globalName:'ReviewCloud',minify:true,write:false});
    html=html.replace("connect-src 'none'","connect-src https://identitytoolkit.googleapis.com https://securetoken.googleapis.com wss://*.firebaseio.com")
      .replace('</style>',()=>read('cloud.css')+'</style>')
      .replace('<!--SYNC_STATUS-->','<button id="cloud" aria-haspopup="dialog" aria-live="polite">Sync</button>')
      .replace('<!--SYNC_DETAILS-->','<button id="cloud-details" aria-haspopup="dialog">Sign in to save to Firebase</button>')
      .replace('</main>',()=>'</main>'+read('cloud.html'))
      .replace('/*SYNC_MODULE*/',()=>sdk.outputFiles[0].text)
      .replace('/*START_SYNC*/',()=>`cloud=ReviewCloud.start(${encode(config)}, {
        revision,prefix,keys,read,write,title,details,current,get:key=>decisions.get(key),
        apply(key,row) {
          if(row) decisions.set(key,row); else decisions.delete(key);
          write(key,row);
          if(undo?.key===key) undo=null;
          updateReview();
          if(!editing) previewEdits();
          if($('#review').open) renderList();
        }
      });`);
  }
  fs.writeFileSync(output,html.replace('/*BUNDLES*/',()=>encode(payload)));
  return {project:payload.project,revision,pages:payload.pages.length,sync:!!webFile};
}
if(process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(await render(...process.argv.slice(2))));
}
