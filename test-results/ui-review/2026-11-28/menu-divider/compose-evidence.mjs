import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dir = path.resolve('test-results/ui-review/2026-11-28/menu-divider');
await mkdir(path.join(dir, 'native-frames'), { recursive: true });
const label = (text, width) => Buffer.from(`<svg width="${width}" height="28" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="white"/><text x="6" y="19" font-family="Arial" font-size="14" fill="black">${text}</text></svg>`);
const phase2 = process.argv[2] === 'phase2';
const interruption = process.argv[2] === 'interruption';
const samples = interruption ? [0.68,0.72,0.76,0.8,0.84,0.88,0.92,0.96,1,1.04,1.08,1.12,1.2,1.4,1.6,1.68,1.76,1.84] : phase2 ? [1.6, 1.64, 1.68, 1.72, 1.76, 1.8, 1.84, 1.92, 2.56, 2.6, 2.64, 2.68, 2.72, 2.76, 2.8, 2.88, 2.96, 3.04] : [0.72, 0.76, 0.8, 0.84, 0.88, 0.92, 0.96, 1, 1.04, 1.08, 1.12, 1.2, 2.2, 2.28, 2.32, 2.4, 2.44, 2.52];
const metadata = [];
for (const name of interruption ? ['interruption-normal','interruption-reduced'] : ['expressive-normal', 'standard-normal', 'expressive-reduced']) {
  const images = [];
  for (const [index, time] of samples.entries()) {
    const file = path.join(dir, 'native-frames', `${name}-${time.toFixed(2)}.png`);
    const crop = await sharp(file).extract({ left: 0, top: 140, width: 300, height: 240 }).png().toBuffer();
    const left = (index % 6) * 300, top = Math.floor(index / 6) * 268;
    images.push({ input: label(`${name} t=${time.toFixed(2)}s`, 300), left, top });
    images.push({ input: crop, left, top: top + 28 });
  }
  const output = path.join(dir, 'images', `${name}-native${phase2 ? '-phase2' : ''}-contact.png`);
  await sharp({ create: { width: 1800, height: 804, channels: 3, background: '#ffffff' } }).composite(images).png().toFile(output);
  metadata.push({ name, video: `videos/${name}.webm`, frameRate: '25fps per retained video container metadata', samplesSeconds: samples, crop: { left: 0, top: 140, width: 300, height: 240 }, contactSheet: `images/${name}-native${phase2 ? '-phase2' : ''}-contact.png`, alteration: 'Unscaled native-frame crops with labels; full frames preserved separately.' });
}
const composite = [];
for (const [row, engine] of ['chromium', 'firefox', 'webkit'].entries()) {
  for (const [col, variant] of ['dark-standard-crop', 'boundary-line-crop', 'forced-crop'].entries()) {
    const file = path.join(dir, 'images', `${engine}-${variant}.png`);
    const buffer = await sharp(file).png().toBuffer();
    composite.push({ input: label(`${engine}: ${variant}`, 320), left: col * 320, top: row * 340 });
    composite.push({ input: buffer, left: col * 320 + 8, top: row * 340 + 32 });
  }
}
await sharp({ create: { width: 960, height: 1020, channels: 3, background: '#eeeeee' } }).composite(composite).png().toFile(path.join(dir, 'images', 'cross-browser-contact.png'));
await writeFile(path.join(dir, interruption ? 'native-frame-interruption-metadata.json' : phase2 ? 'native-frame-phase2-metadata.json' : 'native-frame-metadata.json'), JSON.stringify(metadata, null, 2));
console.log('Native frames and labelled contact sheets saved without scaling/cadence changes.');
