import { chromium } from '@playwright/test';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import path from 'node:path';

const dir = path.resolve('test-results/ui-review/2026-11-28/menu-divider');
await mkdir(path.join(dir, 'native-frames'), { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.goto('http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-divider/harness-v1.html', { waitUntil: 'networkidle' });
const phase2 = process.argv[2] === 'phase2';
const interruption = process.argv[2] === 'interruption';
const samples = interruption ? [0.68,0.72,0.76,0.8,0.84,0.88,0.92,0.96,1,1.04,1.08,1.12,1.2,1.4,1.6,1.68,1.76,1.84] : phase2 ? [1.6, 1.64, 1.68, 1.72, 1.76, 1.8, 1.84, 1.92, 2.56, 2.6, 2.64, 2.68, 2.72, 2.76, 2.8, 2.88, 2.96, 3.04] : [0.72, 0.76, 0.8, 0.84, 0.88, 0.92, 0.96, 1, 1.04, 1.08, 1.12, 1.2, 2.2, 2.28, 2.32, 2.4, 2.44, 2.52];
const metadata = [];
for (const name of interruption ? ['interruption-normal','interruption-reduced'] : ['expressive-normal', 'standard-normal', 'expressive-reduced']) {
  const source = `http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-divider/videos/${name}.webm`;
  const data = await page.evaluate(async (src) => {
    const video = document.createElement('video');
    video.preload = 'auto';
    video.src = src;
    await new Promise((resolve, reject) => { video.onloadeddata = resolve; video.onerror = () => reject(new Error('native decoder load error')); });
    window.qaVideo = video;
    return { width: video.videoWidth, height: video.videoHeight, duration: video.duration, decoder: 'Chromium native HTMLMediaElement VP9 decoder to unscaled canvas' };
  }, source);
  for (const time of samples) {
    const dataUrl = await page.evaluate(async (t) => {
      const video = window.qaVideo;
      video.currentTime = t;
      await new Promise((resolve) => { video.onseeked = resolve; });
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth; canvas.height = video.videoHeight;
      canvas.getContext('2d').drawImage(video, 0, 0);
      return canvas.toDataURL('image/png');
    }, time);
    await writeFile(path.join(dir, 'native-frames', `${name}-${time.toFixed(2)}.png`), Buffer.from(dataUrl.split(',')[1], 'base64'));
  }
  metadata.push({ name, source, ...data, samplesSeconds: samples });
}
await writeFile(path.join(dir, interruption ? 'native-decoder-interruption-metadata.json' : phase2 ? 'native-decoder-phase2-metadata.json' : 'native-decoder-metadata.json'), JSON.stringify(metadata, null, 2));
const attempts = JSON.parse(await readFile(path.join(dir, 'diagnostic-attempts.json'), 'utf8'));
if (!attempts.some(({ attempt }) => attempt === 2)) attempts.push({ at: new Date().toISOString(), attempt: 2, command: 'python3 Pillow capability probe', outcome: 'ModuleNotFoundError: PIL', disposition: 'Image-tool capability probe; used installed sharp for unscaled evidence contact composition.' });
if (!attempts.some(({ attempt }) => attempt === 3)) attempts.push({ at: new Date().toISOString(), attempt: 3, command: 'Playwright cached ffmpeg-1011 native VP9 decode', outcome: 'No decoder found for vp9; extraction failed before output PNG.', correction: 'Retained VP9 source videos; decoded actual frames through real Chromium native HTMLMediaElement/canvas at declared times. No motion rerun or criterion change.', disposition: 'Decoder capability artifact; native review uses equivalent real browser decoder.' });
await writeFile(path.join(dir, 'diagnostic-attempts.json'), JSON.stringify(attempts, null, 2));
await browser.close();
console.log(JSON.stringify(metadata, null, 2));
