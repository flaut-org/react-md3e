import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const out=resolve('test-results/ui-review/2026-11-28/checkbox');const b=await chromium.launch({headless:true});const p=await b.newPage({viewport:{width:1470,height:1000}});
await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/checkbox/v3-native-chromium-true.html');await p.locator('img').last().waitFor();await p.screenshot({path:resolve(out,'v3-native-chromium-true.png'),fullPage:true});
await p.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/checkbox/harness.html');await p.locator('[data-harness-version="checkbox-v1"]').waitFor();await p.evaluate(()=>document.fonts.ready);
const result={time:new Date().toISOString(),error:await p.getByTestId('error').evaluate(n=>({invalid:n.getAttribute('aria-invalid'),description:n.getAttribute('aria-describedby'),descriptionText:document.getElementById(n.getAttribute('aria-describedby'))?.textContent})),names:await p.locator('#labels').ariaSnapshot()};
await p.getByTestId('initial-true').screenshot({path:resolve(out,'glyph-checked-close.png'),animations:'allow'});await p.getByTestId('mixed-false').screenshot({path:resolve(out,'glyph-mixed-close.png'),animations:'allow'});
await writeFile(resolve(out,'last-evidence.json'),JSON.stringify(result,null,2));await b.close();console.log(JSON.stringify(result,null,2));
