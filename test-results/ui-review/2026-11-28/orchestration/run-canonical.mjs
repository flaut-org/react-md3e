import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
const root='test-results/ui-review/2026-11-28';
const state=JSON.parse(fs.readFileSync(`${root}/catalog/audit-state.json`));
if(state.components.some(row=>row.status!=='reported')) throw new Error('Run the shared canonical comparison only after every independent component report.');
const file=`${root}/catalog/canonical-checkout.json`;
const info=JSON.parse(fs.readFileSync(file));
if(!info.directory.startsWith('/private/tmp/react-md3e-qa-canonical-')) throw new Error('Unexpected canonical checkout path.');
const baselineInventory=()=>{
 const files={};
 const walk=(directory,inBaseline=false)=>{
  for(const entry of fs.readdirSync(directory,{withFileTypes:true})) {
   const file=path.join(directory,entry.name);
   if(entry.isDirectory()&&!['node_modules','dist','.git','test-results'].includes(entry.name)) walk(file,inBaseline||entry.name==='baselines');
   else if(entry.isFile()&&inBaseline) files[path.relative(info.directory,file)]=crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  }
 };
 walk(path.join(info.directory,'packages'));
 return Object.fromEntries(Object.entries(files).sort(([a],[b])=>a.localeCompare(b)));
};
const baselinesBefore=baselineInventory();
if(!Object.keys(baselinesBefore).length) throw new Error('Canonical checkout has no tracked baseline files to preserve.');
const logFile=`${root}/orchestration/canonical-container.log`;
const fd=fs.openSync(logFile,'a');
const image='react-md3e-independent-audit:1.64.1-amd64';
const volume='react-md3e-independent-audit-20261128-dependencies';
info.startedAt=new Date().toISOString();
info.comparison='RUNNING';
info.log=logFile;
info.image=image;info.platform='linux/amd64';info.dependencyVolume=volume;
fs.writeFileSync(file,JSON.stringify(info,null,2)+'\n');
let status=0;
for(const args of [
 ['build','--platform','linux/amd64','-t',image,'-f','scripts/ui-quality/Dockerfile','scripts/ui-quality'],
 ['run','--rm','--platform','linux/amd64','--ipc=host','--mount',`type=bind,source=${info.directory},target=/work`,'--mount',`type=volume,source=${volume},target=/work/node_modules`,'--env','UI_QA_COMMAND=test:ui',image,'node','scripts/ui-quality/container-entry.mjs']
]) {
 console.log(`Running canonical Docker ${args[0]} at ${new Date().toISOString()}; full output: ${logFile}`);
 fs.writeSync(fd,`\n${new Date().toISOString()} docker ${args.join(' ')}\n`);
 const result=spawnSync('docker',args,{cwd:info.directory,stdio:['ignore',fd,fd]});
 status=result.status??1;
 if(result.error) fs.writeSync(fd,String(result.error)+'\n');
 if(status!==0) break;
}
info.finishedAt=new Date().toISOString();info.exitCode=status;
// Keep the isolated runner's diagnostics with the audit; never copy generated output into product files.
const retained=[];
for(const [source,relative] of [
 ['test-results/ui','canonical-comparison/output'],
 ['playwright-report/ui','canonical-comparison/html-report'],
]) {
 const sourcePath=path.join(info.directory,source);
 const destination=`${root}/${relative}`;
 if(fs.existsSync(sourcePath)) {
  fs.cpSync(sourcePath,destination,{recursive:true});
  retained.push({source:sourcePath,artifact:destination});
 }
}
info.retainedDiagnostics=retained;
const baselinesAfter=baselineInventory();
const changedBaselines=[...new Set([...Object.keys(baselinesBefore),...Object.keys(baselinesAfter)])].filter(file=>baselinesBefore[file]!==baselinesAfter[file]);
fs.writeFileSync(`${root}/catalog/canonical-baseline-integrity.json`,JSON.stringify({sourceCommit:state.head,before:baselinesBefore,after:baselinesAfter,changed:changedBaselines,unchanged:changedBaselines.length===0},null,2)+'\n');
if(changedBaselines.length) {
 status=status||1;
 info.exitCode=status;
 info.baselineIntegrity='FAIL: preserve unexpected changed files as evidence; no baseline signoff';
} else info.baselineIntegrity=`PASS: ${Object.keys(baselinesBefore).length} baseline files retain exact SHA-256 bytes`;
info.comparison=status===0?'PASS (canonical unchanged Linux x64 suite)':'FAIL/UNVERIFIED pending inspection of canonical log and failure evidence';
fs.writeFileSync(file,JSON.stringify(info,null,2)+'\n');
fs.closeSync(fd);
console.log(JSON.stringify(info));
process.exitCode=status;
