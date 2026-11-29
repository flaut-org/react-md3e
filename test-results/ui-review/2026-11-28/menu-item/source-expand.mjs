import {chromium} from '@playwright/test';
import {writeFile} from 'node:fs/promises';
const dir='test-results/ui-review/2026-11-28/menu-item';
const browser=await chromium.launch({headless:true});
try {
 const page=await browser.newPage();
 await page.goto('https://m3.material.io/components/menus/specs');
 await page.waitForTimeout(4000);
 const target=page.getByText('Menus - Common',{exact:true});
 await page.getByText('expand_all',{exact:true}).first().click();
 await page.waitForTimeout(1000);
 await writeFile(`${dir}/source-local/md3-specs-common.txt`,await page.locator('body').innerText());
 const revision='33b3d2d28722bf91670634ab0e707192330de497';
 const urls=['tokens/MenuTokens.kt','Menu.kt'].map(path=>`https://raw.githubusercontent.com/androidx/androidx/${revision}/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/${path}`);
 const meta=[];
 for (const url of urls) {const res=await fetch(url);const body=await res.text();await writeFile(`${dir}/source-local/${url.split('/').at(-1)}`,body);meta.push({url,status:res.status,revision,accessedAt:new Date().toISOString()});}
 await writeFile(`${dir}/source-local/androidx-access.json`,JSON.stringify(meta,null,2));
}finally {await browser.close();}
