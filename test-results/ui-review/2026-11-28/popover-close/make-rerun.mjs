import {readFile,writeFile} from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/popover-close';
let s=await readFile(`${dir}/audit.mjs`,'utf8');
s=s.replaceAll('browser-results.json','settled-results.json').replaceAll('waitForTimeout(300)','waitForTimeout(1200)').replaceAll('waitForTimeout(250)','waitForTimeout(1200)').replaceAll('waitForTimeout(220)','waitForTimeout(1200)');
// Retain original early endpoint run and rerun affected cases after finite settling (v1 contract<=2s).
s=s.replace("for(const mode of ['disabled','loading'])", "for(const mode of [])");
s=s.replace("await run('native-form-fieldset-hidden'", "await run('native-form-fieldset-hidden-rerun'");
s=s.replace("for(const variant of ['filled','tonal','outlined','text','elevated'])", "for(const variant of [])");
s=s.replace("for(const size of ['extraSmall','small','medium','large','extraLarge'])", "for(const size of [])");
s=s.replace("await run('appearance-pairs',async()=>{", "await run('appearance-pairs-already-covered',async()=>{");
await writeFile(`${dir}/settled-rerun.mjs`,s);
