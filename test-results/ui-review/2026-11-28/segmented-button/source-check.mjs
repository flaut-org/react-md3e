import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const dir = new URL('./', import.meta.url);
const access = { accessedAt: new Date().toISOString(), references: [] };
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
for (const part of ['overview', 'specs', 'guidelines', 'accessibility']) {
  const url = `https://m3.material.io/components/segmented-buttons/${part}`;
  try {
    const response = await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(1500);
    const body = await page.locator('body').innerText();
    await writeFile(new URL(`source-local/md3-${part}.txt`, dir), body);
    const relevant = body.split('\n').filter(s => /segmented|48|40|five|two|check|select|arrow|Enter|Space|group|May 2025|button groups|icon|label|height|width|padding/i.test(s));
    access.references.push({ url, finalUrl: page.url(), status: response?.status(), title: await page.title(), bodyCharacters: body.length, relevant: relevant.slice(0, 24), revision: 'living official page, no revision exposed' });
  } catch (error) { access.references.push({url, error:String(error)}); }
}
await browser.close();
const prefix = 'https://raw.githubusercontent.com/androidx/androidx/009564af4f3f92df06e213711cb5327ceabc4e47/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/';
for (const file of ['tokens/OutlinedSegmentedButtonTokens.kt','SegmentedButton.kt']) {
  const url = prefix+file;
  try {
    const response = await fetch(url);
    const text = await response.text();
    await writeFile(new URL('source-local/'+file.split('/').at(-1),dir),text);
    access.references.push({url, status:response.status, revision:'009564af4f3f92df06e213711cb5327ceabc4e47', relevant:text.split('\n').filter(s=> /ContainerHeight|IconSize|LabelTextFont|OutlineWidth|Shape|selected|keyboard/i.test(s)).slice(0,14)});
  } catch(error) {access.references.push({url,error:String(error)});}
}
await writeFile(new URL('source-access-control.json',dir),JSON.stringify(access,null,2));
console.log(JSON.stringify(access,null,2));
