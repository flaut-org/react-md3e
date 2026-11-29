import fs from 'node:fs';import crypto from 'node:crypto';
const root='test-results/ui-review/2026-11-28';const [action,component]=process.argv.slice(2);
const file=root+'/catalog/native-form-reset-followups.json';const control=JSON.parse(fs.readFileSync(file));
const row=JSON.parse(fs.readFileSync(root+'/catalog/audit-state.json')).components.find(x=>x.component===component);
if(!row||!['start','resolve'].includes(action))throw new Error('Use start|resolve with an exact public component.');
if(action==='start'){
 if(!control.pendingOwners.includes(component))throw new Error('Component is not pending native reset closure.');
 if(!control.activeOwners.includes(component))control.activeOwners.push(component);
}else{
 const candidates=[root+'/'+row.slug+'/native-form-reset-control.json',root+'/'+row.slug+'/raw/native-form-reset-control.json'];const evidence=candidates.find(file=>fs.existsSync(file));if(!evidence)throw new Error('Missing original-owner native reset evidence.');const content=fs.readFileSync(evidence);const data=JSON.parse(content);
 control.pendingOwners=control.pendingOwners.filter(x=>x!==component);control.activeOwners=control.activeOwners.filter(x=>x!==component);
 control.resolvedOwners=control.resolvedOwners.filter(x=>x.component!==component);
 control.resolvedOwners.push({component,agent:row.agent,reviewedAt:new Date().toISOString(),evidence,sha256:crypto.createHash('sha256').update(content).digest('hex'),outcome:data.outcome??data.decision??data.result??data.status??'See original independent owner control.'});
}
fs.writeFileSync(file,JSON.stringify(control,null,2)+'\n');console.log(JSON.stringify({action,component,pending:control.pendingOwners,active:control.activeOwners}));
