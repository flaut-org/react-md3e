import { readFile, writeFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile);
const dir = 'test-results/ui-review/2026-11-28/card-action-area';
const ffmpeg = '/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const manifest = [];
for (const engine of ['chromium', 'firefox', 'webkit']) {
  const data = JSON.parse(await readFile(`${dir}/${engine}/motion/results.json`, 'utf8'));
  for (const row of data.records) {
    const press = row.timeline.find(e => e.event === 'pointerdown').wallVideoApproxMs / 1000;
    const up = row.timeline.find(e => e.event === 'pointerup').wallVideoApproxMs / 1000;
    const frames = [];
    for (const [index, time] of [press + .03, press + .12, press + .3, press + .55, up + .15, up + .4].entries()) {
      const path = row.video.replace('native.webm', `native-frame-${index}.png`);
      await run(ffmpeg, ['-y', '-ss', time.toFixed(3), '-i', row.video, '-frames:v', '1', path]);
      frames.push({ path, seekSeconds: Number(time.toFixed(3)), note: 'Native video seek; timing relative to approximate wall clock context creation, actual trajectory decisions use recorder/native visual poses.' });
    }
    manifest.push({ engine, label: row.label, video: row.video, frames });
  }
}
await writeFile(`${dir}/native-frame-manifest.json`, JSON.stringify(manifest, null, 2));
console.log(JSON.stringify(manifest.map(m => ({engine:m.engine,label:m.label,frames:m.frames.length})),null,2));
