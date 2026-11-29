import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { writeFile } from 'node:fs/promises';
const base=new URL('./',import.meta.url).pathname;
const url='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/fab-menu/harness.html';
const browser=await chromium.launch();
const context=await browser.newContext({viewport:{width:1000,height:800}});
const page=await context.newPage();
await page.goto(`${url}?count=2`);await page.locator('#fab-toggle').waitFor();
await page.locator('#fab-toggle').press('ArrowDown');await page.waitForTimeout(850);
const focus=[];
for(const key of ['Shift+Tab','Tab','Tab']) {
  await page.keyboard.press(key);await page.waitForTimeout(200);
  focus.push({key,...await page.evaluate(()=>({active:document.activeElement?.outerHTML,expanded:document.querySelector('#fab-toggle').getAttribute('aria-expanded'),events:window.qaEvents}))});
}
await page.locator('#fab-toggle').press('ArrowDown');await page.waitForTimeout(850);
const scoped=await new AxeBuilder({page}).include('[data-testid="subject"]').include('[data-testid="popup"]').analyze();
await writeFile(`${base}axe-scoped.json`,JSON.stringify(scoped,null,2));
await page.locator('#before').click();await page.waitForTimeout(850);
const defaultOutside=await page.evaluate(()=>({events:window.qaEvents,expanded:document.querySelector('#fab-toggle').getAttribute('aria-expanded')}));
await page.goto(`${url}?count=2&modal=true`);await page.locator('#fab-toggle').click();await page.waitForTimeout(850);
await page.mouse.click(45,70);await page.waitForTimeout(850);
const modalOutside=await page.evaluate(()=>({events:window.qaEvents,expanded:document.querySelector('#fab-toggle').getAttribute('aria-expanded')}));
await writeFile(`${base}focus-and-outside.json`,JSON.stringify({focus,scopedViolations:scoped.violations,defaultOutside,modalOutside},null,2));
console.log({scopedViolations:scoped.violations.map(x=>x.id),focus:focus.map(x=>({key:x.key,active:x.active,expanded:x.expanded})),defaultOutside,modalOutside});
await context.close();await browser.close();
