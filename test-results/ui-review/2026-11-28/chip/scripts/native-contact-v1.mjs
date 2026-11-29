import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import sharp from 'sharp';
const exec = promisify(execFile);
const dir = new URL('../', import.meta.url).pathname;
await mkdir(dir + 'images/native', { recursive: true });
const summaries = JSON.parse(await readFile(dir + 'raw/motion-control-summary.json', 'utf8'));
const manifest = [];
for (const entry of summaries) {
  const layers = [];
  for (const [row, transition] of entry.transitions.entries()) {
    const offsets = [-.04, .04, .08, .12, .2, .4];
    for (const [column, offset] of offsets.entries()) {
      const seconds = Math.max(0, transition.actionAt / 1000 + offset);
      const filename = `images/native/${entry.prefix}-${transition.transition}-${column}.png`;
      await exec('/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac', ['-loglevel', 'error', '-ss', String(seconds), '-i', dir + entry.video, '-frames:v', '1', '-y', dir + filename]);
      const crop = await sharp(dir + filename).extract({ left: 55, top: 135, width: 410, height: 90 }).png().toBuffer();
      const label = `<svg width="410" height="25"><rect width="410" height="25" fill="white"/><text x="4" y="17" font-size="14">${transition.transition} native ${seconds.toFixed(3)}s</text></svg>`;
      layers.push({ input: Buffer.from(label), top: row * 115, left: column * 410 }, { input: crop, top: row * 115 + 25, left: column * 410 });
      manifest.push({ video: entry.video, transition: transition.transition, seconds, frame: filename, crop: { x: 55, y: 135, width: 410, height: 90 } });
    }
  }
  await sharp({ create: { width: 2460, height: 460, channels: 3, background: '#fff' } }).composite(layers).png().toFile(dir + `images/${entry.prefix}-native-contact.png`);
}
await writeFile(dir + 'raw/native-frame-manifest.json', JSON.stringify(manifest, null, 2));
