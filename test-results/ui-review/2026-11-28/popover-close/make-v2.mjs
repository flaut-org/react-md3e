import {readFile,writeFile} from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/popover-close';
const old=await readFile(`${dir}/harness-v1.tsx`,'utf8');
const next=old.replaceAll('popover-close-v1','popover-close-v2').replace('#main-popup{display:flex;flex-direction:column;gap:12px;}',"#main-popup{${mode === 'layout' ? 'display:flex;flex-direction:column;gap:12px;' : ''}}");
await writeFile(`${dir}/harness-v2.tsx`,next);
await writeFile(`${dir}/harness-v2.html`,(await readFile(`${dir}/harness.html`,'utf8')).replace('./harness-v1.tsx','./harness-v2.tsx'));
