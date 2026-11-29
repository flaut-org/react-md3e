import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const dir = new URL('.', import.meta.url).pathname;
const firstUiCheckAt = new Date().toISOString();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, locale: 'en-US', timezoneId: 'UTC' });
const messages = [];
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') messages.push({type:m.type(),text:m.text()}); });
page.on('pageerror', e => messages.push({type:'pageerror',text:e.message}));
const stories=[];
for (const story of ['playground','three-months','right-to-left']) {
  await page.goto(`http://127.0.0.1:6106/iframe.html?id=components-rangecalendar--${story}&viewMode=story`);
  await page.locator('[data-md3-range-calendar]').waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({path:`${dir}storybook-${story}.png`,fullPage:true});
  stories.push({story, snapshot:await page.locator('[data-md3-range-calendar]').ariaSnapshot(), boxes:await page.locator('[data-md3-range-calendar]').evaluate(root=>({root:root.getBoundingClientRect().toJSON(),panels:[...root.querySelectorAll('[data-md3-calendar]')].map(p=>p.getBoundingClientRect().toJSON()),tabs:[...root.querySelectorAll('button[data-date][tabindex="0"]')].map(b=>b.dataset.date)}))});
}
await writeFile(`${dir}storybook-probe.json`,JSON.stringify({firstUiCheckAt,version:browser.version(),messages,stories},null,2));
await browser.close();
