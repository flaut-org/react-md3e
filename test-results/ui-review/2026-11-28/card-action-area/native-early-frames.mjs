import { chromium } from 'playwright';
import { readFile, writeFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile); const dir = 'test-results/ui-review/2026-11-28/card-action-area'; const binary = '/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const browser = await chromium.launch({ headless: true }); const page = await browser.newPage(); const manifest = [];
for (const [engine, label] of [['chromium', 'standard-no-preference'], ['firefox', 'expressive-no-preference'], ['webkit', 'expressive-no-preference']]) {
  const folder = `${dir}/${engine}/motion/${label}`; const analysis = JSON.parse(await readFile(`${folder}/analysis.json`, 'utf8')); const frames = [];
  for (let index = 0; index < 16; index += 1) { const time = (index + 1) * .05; const path = `${folder}/early-${index}.png`; await run(binary, ['-y', '-ss', time.toFixed(3), '-i', `${folder}/native.webm`, '-frames:v', '1', path]); frames.push({ path, time, src: `data:image/png;base64,${(await readFile(path)).toString('base64')}` }); }
  const url = await page.evaluate(async ({ frames, r, engine, label }) => { const crop = { x: Math.max(0, r.x - 12), y: Math.max(0, r.y - 12), w: r.width + 24, h: r.height + 24 }; const width = Math.ceil(crop.w); const height = Math.ceil(crop.h) + 26; const c = document.createElement('canvas'); c.width = width * 4; c.height = height * 4 + 36; const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.fillStyle = '#000'; ctx.font = '13px sans-serif'; ctx.fillText(`${engine} ${label}: fixed 50ms native-video seeks, cropped only; originals retained`, 8, 20); for (const [i, f] of frames.entries()) { const img = new Image(); img.src = f.src; await img.decode(); const x = (i % 4) * width; const y = 36 + Math.floor(i / 4) * height; ctx.fillText(`seek ${f.time.toFixed(2)}s`, x + 6, y + 17); ctx.drawImage(img, crop.x, crop.y, crop.w, crop.h, x, y + 24, crop.w, crop.h); } return c.toDataURL(); }, { frames, r: analysis.initial.card, engine, label });
  const contact = `${folder}/native-early-contact.png`; await writeFile(contact, Buffer.from(url.split(',')[1], 'base64')); manifest.push({ engine, label, contact, frames: frames.map(({src,...row}) => row) });
}
await writeFile(`${dir}/native-early-manifest.json`, JSON.stringify(manifest, null, 2)); await browser.close(); console.log(manifest.map(r => r.contact).join('\n'));
