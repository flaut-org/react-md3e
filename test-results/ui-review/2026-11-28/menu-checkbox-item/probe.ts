import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const base = new URL('./', import.meta.url);
const firstUiCheckAt = new Date().toISOString();
await writeFile(new URL('first-ui-check.json',base), JSON.stringify({firstUiCheckAt},null,2),{flag:'wx'});
const browser = await chromium.launch();
try {
 const page=await browser.newPage({viewport:{width:1000,height:900}});
 await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-checkbox-item/harness.html?mode=compact');
 await page.locator('[data-harness-version="menu-checkbox-v1"]').waitFor();
 await page.locator('#opener').click(); await page.waitForTimeout(650);
 await page.screenshot({path:new URL('artifacts/probe.png',base).pathname});
 console.log(await page.locator('#audit-menu').ariaSnapshot());
 console.log(await page.locator('#basic').evaluate(el=>({html:el.outerHTML,rect:el.getBoundingClientRect().toJSON()})));
 const story=await browser.newPage(); await story.goto('http://127.0.0.1:6106/iframe.html?id=components-menu--selection&viewMode=story'); await story.getByRole('button',{name:'Open menu'}).click(); await story.waitForTimeout(650); await story.screenshot({path:new URL('artifacts/storybook-selection.png',base).pathname}); console.log(await story.getByRole('menu').ariaSnapshot());
} finally {await browser.close();}
