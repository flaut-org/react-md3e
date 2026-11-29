import {readFile,writeFile} from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/badge';
const src=await readFile(`${dir}/harness-v1.tsx`,'utf8');
const next=src.replace('badge-v1','badge-v2').replace('<div dir={dir} key={dir}>','<div dir={dir} key={dir} style={{padding:32}}>')
.replace('<div className="testrow"><Badge badgeContent="999+" data-testid="large-text-badge">','<div className="testrow" style={{gap:96}}><Badge badgeContent="999+" data-testid="large-text-badge">');
await writeFile(`${dir}/harness-v2.tsx`,next);
await writeFile(`${dir}/harness-v2.html`,(await readFile(`${dir}/harness-v1.html`,'utf8')).replace('harness-v1.tsx','harness-v2.tsx'));
