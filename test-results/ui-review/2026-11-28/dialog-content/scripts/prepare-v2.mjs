import { readFile, writeFile } from 'node:fs/promises';

const root='test-results/ui-review/2026-11-28/dialog-content';
const source=await readFile(`${root}/harness-v1.tsx`,'utf8');
const next=source.replace('data-harness-version="dialog-content-v1"','data-harness-version="dialog-content-v2"')
  .replace('fullScreen={fullScreen} scroll={bodyScroll', "aria-label={params.has('noTitle') ? 'Journey review' : undefined} fullScreen={fullScreen} scroll={bodyScroll")
  .replace('<p data-testid="first"', "{mode !== 'empty' && <><p data-testid=\"first\"")
  .replace('              </DialogContent>\n              <DialogActions', '                </>}\n              </DialogContent>\n              <DialogActions');
await writeFile(`${root}/harness-v2.tsx`,next);
await writeFile(`${root}/harness-v2.html`,(await readFile(`${root}/harness.html`,'utf8')).replace('./harness-v1.tsx','./harness-v2.tsx'));
const at=new Date().toISOString();
await writeFile(`${root}/raw/amendment-v2.json`,JSON.stringify({at,timing:'after observation, before corrected rerun',ids:['DC-06','DC-08','DC-12'],reason:'No-title fixture omitted required parent aria-label; public Dialog docs require explicit accessible name when no DialogTitle. Preserve v1 axe aria-dialog-name result as consumer-fixture failure. New immutable v2 adds only the parent name, explicit empty-content control, and version marker; no product or acceptance criteria change.'},null,2));
console.log(at);
