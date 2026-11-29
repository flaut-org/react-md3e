import { chromium } from 'playwright';
import { readFile, writeFile } from 'node:fs/promises';
const dir = 'test-results/ui-review/2026-11-28/card-action-area';
const manifest = JSON.parse(await readFile(`${dir}/native-frame-manifest.json`, 'utf8'));
const browser = await chromium.launch({ headless: true }); const page = await browser.newPage();
for (const row of manifest) {
  const analysis = JSON.parse(await readFile(`${dir}/${row.engine}/motion/${row.label}/analysis.json`, 'utf8'));
  const r = analysis.initial.card;
  const frames = await Promise.all(row.frames.map(async f => ({ ...f, src: `data:image/png;base64,${(await readFile(f.path)).toString('base64')}` })));
  const url = await page.evaluate(async ({ frames, r, row }) => {
    const crop = { x: Math.max(0, r.x - 12), y: Math.max(0, r.y - 12), width: r.width + 24, height: r.height + 24 };
    const cellW = Math.ceil(crop.width); const cellH = Math.ceil(crop.height) + 34;
    const canvas = document.createElement('canvas'); canvas.width = cellW * 3; canvas.height = cellH * 2 + 42; const ctx = canvas.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.fillStyle = '#000'; ctx.font = '14px sans-serif'; ctx.fillText(`${row.engine} ${row.label} — native video crops; source frames preserved`, 8, 18); ctx.fillText('Approximate video seeks; no recolor, interpolation, or timing alteration.', 8, 36);
    for (const [index, f] of frames.entries()) { const img = new Image(); img.src = f.src; await img.decode(); const x = (index % 3) * cellW; const y = 42 + Math.floor(index / 3) * cellH; ctx.fillText(`${index}: seek ${f.seekSeconds}s`, x + 6, y + 20); ctx.drawImage(img, crop.x, crop.y, crop.width, crop.height, x, y + 30, crop.width, crop.height); }
    return canvas.toDataURL('image/png');
  }, { frames, r, row });
  const path = `${dir}/${row.engine}/motion/${row.label}/native-contact.png`; await writeFile(path, Buffer.from(url.split(',')[1], 'base64')); row.contact = path;
}
await writeFile(`${dir}/native-frame-manifest.json`, JSON.stringify(manifest, null, 2)); await browser.close(); console.log(manifest.map(r => r.contact).join('\n'));
