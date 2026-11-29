import fs from 'node:fs';import path from 'node:path';
const root='test-results/ui-review/2026-11-28';
const file=root+'/catalog/publication-local-only.json';
const existing=fs.existsSync(file)?JSON.parse(fs.readFileSync(file)):[];
const entries=new Map(existing.map(x=>{const normalized=x.path.replace(/\/+$/,'');return [normalized,{...x,path:normalized}];}));
const rows=JSON.parse(fs.readFileSync(root+'/catalog/audit-state.json')).components;
for(const row of rows){
 for (const control of [root+'/'+row.slug+'/source-access-control.json',root+'/'+row.slug+'/summary.json']) {
 if(!fs.existsSync(control))continue;
 const data=JSON.parse(fs.readFileSync(control));
 for(const item of data.localOnlyDoNotPublish??[]){
  if(typeof item!=='string'||item.includes('://'))throw new Error('Review non-path local-only declaration: '+control);
  const full=path.normalize(item.startsWith(root+'/')?item:path.join(root,row.slug,item)).replace(/\/\*\*$/,'').replace(/\/+$/,'');
  if(!full.startsWith(root+'/'+row.slug+'/'))throw new Error('Unsafe publication exclusion: '+full);
  if(!fs.existsSync(full))throw new Error('Missing declared local source: '+full);
  entries.set(full,{path:full,reason:'Original component reviewer explicitly marks this full reference/source payload local-only; sanitized access metadata and exact official URLs are public evidence.',declaredBy:control});
 }
 }
}
fs.writeFileSync(file,JSON.stringify([...entries.values()],null,2)+'\n');
console.log(JSON.stringify({explicitLocalOnlyPaths:entries.size}));
