import { chromium } from 'playwright';
import { writeFile, readFile } from 'node:fs/promises';
const base = new URL('./',import.meta.url);
const browser=await chromium.launch({headless:true});
try {
 const page=await browser.newPage({viewport:{width:1000,height:800}});
 const metadata=JSON.parse(await readFile(new URL('discovery-metadata.json',base),'utf8'));
 metadata.firstUiCheckAt=new Date().toISOString();
 await writeFile(new URL('discovery-metadata.json',base),JSON.stringify(metadata,null,2));
 await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-submenu/harness.html');
 await page.locator('[data-harness-version="harness-v1"]').waitFor();
 await page.locator('#opener').press('ArrowDown');
 await page.locator('[data-md3-menu-submenu-trigger]').first().press('ArrowRight');
 await page.waitForTimeout(700);
 console.log(metadata);
 console.log(await page.locator('[data-testid="parent"]').ariaSnapshot());
 console.log(await page.locator('[data-testid="child"]').ariaSnapshot());
 console.log(await page.locator('[data-testid="child"]').evaluate(e=>({html:e.outerHTML.slice(0,1800),rect:e.getBoundingClientRect().toJSON(),origin:getComputedStyle(e).transformOrigin})));
 await page.screenshot({path:new URL('artifacts/first-open.png',base).pathname});
}finally{await browser.close();}
