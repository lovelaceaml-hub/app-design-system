// Run on the selected project, never on a parent directory full of unrelated apps.
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";

const assets = fileURLToPath(new URL("../assets/",import.meta.url));
const guide = "docs/design/FIRST-DRAFT.md";
const contracts = ["PRODUCT-BRIEF","USER-JOURNEYS","DESIGN","HOSTING-DECISION","ASSET-SOURCES","UI-QUALITY-REPORT"];
const projectPointer = `# Project instructions

Start interface work with \`design-pass\` and use one intake. For a new interface or substantial redesign, use \`build-polished-apps\` and read [the first design brief](${guide}) before layout. Record the first user task and product constraints in [the product brief](docs/PRODUCT-BRIEF.md). For small revisions, use the existing design lock, approved direction and focused checks on the affected screens. Keep the review separate from production.
`;

function entry(file) {
  try { return fs.lstatSync(file); }
  catch (error) { if(error.code==="ENOENT") return null; throw error; }
}

export function initialize(root,{dryRun=false}={}) {
  if(!root || !entry(root)?.isDirectory()) throw Error("Choose an existing project directory.");
  root=fs.realpathSync(root);
  if(path.parse(root).root===root) throw Error("Choose a project directory, not a filesystem root.");
  const read=(file)=>fs.readFileSync(path.join(assets,file),"utf8");
  const files=new Map([
    [guide,read("first-draft/FIRST-DRAFT.md")],
    ["docs/design/first-draft.css",read("first-draft/first-draft.css")],
    ...contracts.map(name=>["docs/"+name+".md",read("project-contracts/"+name+".md")]),
    ["AGENTS.md",projectPointer]
  ]);
  const result={created:[],preserved:[],dryRun};
  // A project's docs tree may link into another workspace. Do not follow it.
  for(const name of ["docs","docs/design",...files.keys()]) {
    const info=entry(path.join(root,name));
    if(!info) continue;
    if(files.has(name) && (info.isFile()||info.isSymbolicLink())) {
      result.preserved.push(name);
    } else if(files.has(name)||!info.isDirectory()){
      throw Error("Expected a project-local directory or ordinary file at "+name);
    }
  }
  if(!dryRun) fs.mkdirSync(path.join(root,"docs/design"),{recursive:true});
  for(const [name,body] of files) {
    if(result.preserved.includes(name)) continue;
    if(!dryRun) fs.writeFileSync(path.join(root,name),body,{flag:"wx"});
    result.created.push(name);
  }
  return result;
}

if(process.argv[1] && fs.realpathSync(process.argv[1])===fileURLToPath(import.meta.url)){
  const [root,flag,...rest]=process.argv.slice(2);
  if(!root||root.startsWith("-")||(flag && flag!=="--dry-run")||rest.length)
    throw Error("Usage: node start-design.mjs /path/to/project [--dry-run]");
  console.log(JSON.stringify(initialize(root,{dryRun:flag==="--dry-run"}),null,2));
}
