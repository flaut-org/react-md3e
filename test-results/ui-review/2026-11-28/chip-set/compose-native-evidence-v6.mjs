import { readFile, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const dir = path.dirname(fileURLToPath(import.meta.url));
const r4 = JSON.parse(await readFile(path.join(dir, 'results-v4.json'), 'utf8'));
const r1 = JSON.parse(await readFile(path.join(dir, 'results-v1.json'), 'utf8'));
const ffmpeg = '/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const frames = [];
for (const engine of ['firefox', 'webkit']) {
  for (const mode of ['normal', 'reduced']) {
    for (const seconds of [.80, 2.80]) {
      const file = `artifacts/native-frames/${engine}-${mode}-${seconds.toFixed(2)}.png`;
      const result = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-i', path.join(dir, r4.engines[engine][mode].video), '-ss', String(seconds), '-frames:v', '1', '-y', path.join(dir, file)], { encoding: 'utf8' });
      frames.push({ file, seconds, source: r4.engines[engine][mode].video, exitCode: result.status, stderr: result.stderr });
    }
  }
}
for (const mode of ['normal', 'reduced']) {
  for (const seconds of [.70, .74]) {
    const file = `artifacts/native-frames/v1-${mode}-${seconds.toFixed(2)}.png`;
    const result = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-i', path.join(dir, r1[`motion-${mode}`].videoPath), '-ss', String(seconds), '-frames:v', '1', '-y', path.join(dir, file)], { encoding: 'utf8' });
    frames.push({ file, seconds, source: r1[`motion-${mode}`].videoPath, exitCode: result.status, stderr: result.stderr });
  }
}
await writeFile(path.join(dir, 'native-frame-extraction-v6.json'), JSON.stringify({ at: new Date().toISOString(), frames }, null, 2));
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 966 }, deviceScaleFactor: 1 });
  const cards = await Promise.all(frames.map(async ({ file }) => `<figure><figcaption>${path.basename(file)}</figcaption><img src="data:image/png;base64,${(await readFile(path.join(dir, file))).toString('base64')}" /></figure>`));
  await page.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(4,375px);background:#ddd;font:14px Arial}figure{margin:0;height:322px}figcaption{height:26px;padding:4px;box-sizing:border-box}img{width:375px;height:292.5px;object-fit:contain;object-position:top left}</style>${cards.join('')}`);
  await page.locator('img').last().waitFor();
  await page.screenshot({ path: path.join(dir, 'artifacts/native-motion-contact-sheet.png') });
} finally { await browser.close(); }
