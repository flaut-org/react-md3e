import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { recordMotion } from '../../../../packages/react-md3e/tests/browser/ui-quality/motion.ts';
import { analyzeSpatialConstraints } from '../../../../packages/react-md3e/tests/browser/ui-quality/spatial.ts';
const dir=path.resolve('test-results/ui-review/2026-11-28/text-field');
const base='http://127.0.0.1:6206/test-results/ui-review/2026-11-28/text-field/harness.html';
const browser=await chromium.launch(); const results=[];
for(const reduce of ['no-preference','reduce']) {
  const context=await browser.newContext({reducedMotion:reduce,viewport:{width:1000,height:800}}); const page=await context.newPage();
  await page.goto(base); await page.locator('#filled').waitFor(); await page.evaluate(()=>document.fonts.ready);
  const info={outputDir:dir,outputPath:f=>path.join(dir,f),attach:async()=>{}};
  const rec=await recordMotion(page,{label:'label[for="filled"]',container:'[data-md3-text-field]:has(#filled) [data-md3-field-container]',field:'#filled'},240);
  await page.locator('#filled').click(); await page.waitForTimeout(45); await page.locator('[data-md3-text-field]:has(#filled)').screenshot({path:path.join(dir,`${reduce}-entry-frame.png`),animations:'allow'});
  await page.locator('#controlled').click(); await page.waitForTimeout(45); await page.locator('[data-md3-text-field]:has(#filled)').screenshot({path:path.join(dir,`${reduce}-reverse-frame.png`),animations:'allow'});
  await page.locator('#filled').click(); await page.waitForTimeout(45); await page.locator('[data-md3-text-field]:has(#filled)').screenshot({path:path.join(dir,`${reduce}-repeat-frame.png`),animations:'allow'});
  await page.waitForTimeout(500); const motion=await rec.stop(info,`${reduce}-interrupted-motion`);
  const initial=motion.frames[0].elements.container;
  const spatial=analyzeSpatialConstraints(motion,[{id:'TF03-container-width',kind:'range',target:'container',metric:'width',min:initial.width-1,max:initial.width+1},{id:'TF03-container-height',kind:'range',target:'container',metric:'height',min:initial.height-1,max:initial.height+1},{id:'TF03-field-containment',kind:'containment',target:'field',boundary:'container'}],{tolerancePx:1,maxFrameGapMs:100,minSamples:2});
  await page.getByRole('button',{name:'Show password'}).click(); await page.waitForTimeout(500);
  const endFocus=await page.evaluate(()=>({active:document.activeElement.getAttribute('aria-label'),labelFont:getComputedStyle(document.querySelector('label[for="adorned"]')).fontSize,adornedFocus:document.querySelector('#adorned')===document.activeElement}));
  results.push({reduce,spatial,frames:motion.frames.length,labelYCount:new Set(motion.frames.map(f=>f.elements.label?.y)).size,endFocus}); await context.close();
}
const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:1000,height:800}}); const page=await context.newPage(); await page.goto('http://127.0.0.1:3100/fields');
const field=page.locator('[data-md3-field-input]').first(); const ssr={count:await page.locator('[data-md3-field-input]').count(),id:await field.getAttribute('id'),labelledBy:await field.getAttribute('aria-labelledby'),describedBy:await field.getAttribute('aria-describedby')};
await page.screenshot({path:path.join(dir,'no-js-server-fields.png'),fullPage:false}); await context.close(); await browser.close();
await writeFile(path.join(dir,'motion-follow-up.json'),JSON.stringify({results,ssr},null,2)); console.log(JSON.stringify({results,ssr},null,2));
