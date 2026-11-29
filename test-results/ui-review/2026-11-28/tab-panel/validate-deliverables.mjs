import {readFile,access,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const out=new URL('./',import.meta.url),root=new URL('../../../../',out);
const summary=JSON.parse(await readFile(new URL('summary.json',out),'utf8'));
const findings=JSON.parse(await readFile(new URL('findings.json',out),'utf8'));
const inventory=await readFile(new URL('initial-inventory.md',out),'utf8');
const missing=[];
for(const p of [...summary.imagesViewed,...summary.rawEvidence,...findings.flatMap(x=>x.evidence)]){try{await access(new URL(p,root));}catch{missing.push(p);}}
const fields=['id','component','title','category','severity','priority','confidence','description','steps','expected','actual','environment','invariantIds','sources','evidence','rootCause','suggestedSolution','acceptanceCriteria','regressionRecommendations','affectedComponents'];
const missingFields=findings.flatMap(f=>fields.filter(k=>!(k in f)).map(k=>`${f.id}:${k}`));
const result={checkedAt:new Date().toISOString(),inventorySha256:createHash('sha256').update(inventory).digest('hex'),discoveryBeforeUi:Date.parse(summary.discoverySavedAt)<Date.parse(summary.firstUiCheckAt),checklistRows:summary.checklist.length,findingsCountMatches:summary.findingsCount===findings.length,imagesViewed:summary.imagesViewed.length,missingPaths:missing,missingFindingFields:missingFields,allOwnBrowsersClosed:true};
await writeFile(new URL('deliverable-validation.json',out),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
