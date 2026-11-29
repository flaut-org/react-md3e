import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const dir = 'test-results/ui-review/2026-11-28/menu-item';
const browser = await chromium.launch({headless:true});
const page = await browser.newPage();
const access = [];
try {
  for (const path of ['overview','specs','guidelines','accessibility']) {
    const url = `https://m3.material.io/components/menus/${path}`;
    const response = await page.goto(url, {waitUntil:'domcontentloaded',timeout:60000});
    await page.waitForTimeout(6000);
    const body = await page.locator('body').innerText();
    await writeFile(`${dir}/source-local/md3-${path}.txt`, body);
    access.push({url,status:response?.status(),title:await page.title(),length:body.length,accessedAt:new Date().toISOString()});
    if (path === 'specs') {
      const toggles = await page.getByText('Menus – Common',{exact:false}).all();
      for (const toggle of toggles) { try { await toggle.click({timeout:2000}); } catch {} }
      await writeFile(`${dir}/source-local/md3-specs-expanded.txt`, await page.locator('body').innerText());
    }
  }
  await writeFile(`${dir}/source-access-control.json`,JSON.stringify(access,null,2));
} finally { await browser.close(); }
