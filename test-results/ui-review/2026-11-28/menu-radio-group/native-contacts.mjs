import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import sharp from 'sharp';
const dir = new URL('./', import.meta.url).pathname;
const data = JSON.parse(await readFile(`${dir}controls-v2.json`, 'utf8'));
const ffmpeg = '/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const metadata = [];
for (const item of data.motion) {
  const frameDir = `${dir}native-frames/${item.id}`;
  await mkdir(frameDir, { recursive: true });
  const result = spawnSync(ffmpeg, ['-y', '-i', item.videoPath, `${frameDir}/frame-%03d.png`], { encoding: 'utf8' });
  await writeFile(`${frameDir}/decode.log`, result.stderr);
  if (result.status) { throw new Error(result.stderr); }
  const frames = (await readdir(frameDir)).filter((name) => name.endsWith('.png')).sort();
  const indices = Array.from({ length: 18 }, (_, i) => 12 + i * 3).filter((i) => i < frames.length);
  const tileWidth = 242; const tileHeight = 374;
  const composites = [];
  for (const [order, index] of indices.entries()) {
    const crop = await sharp(`${frameDir}/${frames[index]}`).extract({ left: 12, top: 94, width: 232, height: 354 }).toBuffer();
    const left = (order % 5) * tileWidth;
    const top = Math.floor(order / 5) * tileHeight;
    const label = Buffer.from(`<svg width="242" height="18"><text x="4" y="13" font-size="11">${item.id} f${index} t=${(index / 25).toFixed(2)}s</text></svg>`);
    composites.push({ input: label, left, top }, { input: crop, left: left + 4, top: top + 18 });
  }
  const target = `${dir}images/native-${item.id}-contact.png`;
  await sharp({ create: { width: tileWidth * 5, height: tileHeight * Math.ceil(indices.length / 5), channels: 3, background: '#ffffff' } }).composite(composites).png().toFile(target);
  metadata.push({ id: item.id, fps: 25, nativeFrameCount: frames.length, contactFrames: indices, contact: target.replace(process.cwd() + '/', '') });
}
await writeFile(`${dir}native-frame-metadata.json`, JSON.stringify(metadata, null, 2));
