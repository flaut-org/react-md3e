import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import sharp from 'sharp';
const dir = new URL('./', import.meta.url).pathname;
const data = JSON.parse(await readFile(`${dir}paint-controls.json`, 'utf8'));
const metadata = [];
for (const item of data.controls.filter((x) => x.video)) {
  const frameDir = `${dir}paint-controls/${item.name}/native-frames`; await mkdir(frameDir, { recursive: true });
  const result = spawnSync('/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac', ['-y', '-i', item.video, `${frameDir}/frame-%03d.png`], { encoding: 'utf8' });
  await writeFile(`${frameDir}/decode.log`, result.stderr);
  if (result.status) { throw new Error(result.stderr); }
  const frames = (await readdir(frameDir)).filter((file) => file.endsWith('.png')).sort();
  const indices = [24, 26, 28, 30, 32, 34, 36, 38, 56, 58, 60, 62, 64, 66, 68, 70].filter((index) => index < frames.length);
  const layers = [];
  for (const [n, index] of indices.entries()) {
    const top = Math.floor(n / 4) * 374; const left = (n % 4) * 242;
    const crop = await sharp(`${frameDir}/${frames[index]}`).extract({ left: 12, top: 94, width: 232, height: 354 }).toBuffer();
    const label = Buffer.from(`<svg width="242" height="18"><text x="4" y="13" font-size="11">${item.name} repeat f${index} t=${(index / 25).toFixed(2)}s</text></svg>`);
    layers.push({ input: label, top, left }, { input: crop, top: top + 18, left: left + 4 });
  }
  const file = `${dir}images/paint-repeat-${item.name}-contact.png`;
  await sharp({ create: { width: 968, height: 374 * Math.ceil(indices.length / 4), channels: 3, background: '#fff' } }).composite(layers).png().toFile(file);
  metadata.push({ name: item.name, fps: 25, frames: frames.length, indices, image: file.replace(process.cwd() + '/', '') });
}
const layers = [];
for (const [n, name] of ['chromium', 'firefox', 'webkit'].entries()) {
  const crop = await sharp(`${dir}images/${name}-hidden-control-confirmed.png`).extract({ left: 14, top: 140, width: 232, height: 390 }).toBuffer();
  const label = Buffer.from(`<svg width="250" height="28"><text x="6" y="14" font-size="13">${name}: hidden=true</text><text x="6" y="26" font-size="10">Bare hidden div: 0 x 0; group: ~209 x 90</text></svg>`);
  layers.push({ input: label, top: 0, left: n * 250 }, { input: crop, top: 30, left: n * 250 + 6 });
}
await sharp({ create: { width: 750, height: 424, channels: 3, background: '#fff' } }).composite(layers).png().toFile(`${dir}images/hidden-three-engines-contact.png`);
await writeFile(`${dir}paint-native-metadata.json`, JSON.stringify(metadata, null, 2));
