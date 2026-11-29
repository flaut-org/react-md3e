import {readFile,writeFile} from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/badge';
let source=await readFile(`${dir}/followup-v2.mjs`,'utf8');
source=source.replace('followup-v2.json','followup-v3.json').replace("await page.getByTestId('streamed-badge').waitFor();","await page.getByTestId('streamed-badge').waitFor({state:'attached'});")
.replace("await browser.close();\n}","await browser.close();await writeFile(`${dir}/followup-v3.json`,JSON.stringify(out,null,2));\n}")
.replace("label:await page.getByTestId('streamed-badge').innerText(),aria:","visible:await page.getByTestId('streamed-badge').isVisible(),label:await page.getByTestId('streamed-badge').textContent(),aria:");
await writeFile(`${dir}/followup-v3.mjs`,source);
