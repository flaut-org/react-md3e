import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdir, access, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
const run = promisify(execFile);
const dir = new URL('./', import.meta.url).pathname;
const ffmpeg = '/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
await mkdir(`${dir}/native-frames`, { recursive: true });
const index = [];
for (const engine of ['chromium', 'firefox', 'webkit']) {
  const tiles = [];
  let n = 0;
  for (const [mode, times] of [['no-preference', [0.72,0.80,0.88,0.96,1.04,1.20,1.44,1.60,2.16]], ['reduce',[0.72,0.88,1.04]]]) {
    const input = `${dir}/videos/${engine}-${mode}.webm`;
    await access(input);
    for (const time of times) {
      const file = `${dir}/native-frames/${engine}-${mode}-${time.toFixed(2)}.png`;
      await run(ffmpeg, ['-loglevel','error','-ss',String(time),'-i',input,'-frames:v','1','-y',file]);
      const crop = await sharp(file).extract({left:150,top:270,width:380,height:220}).png().toBuffer();
      const label = Buffer.from(`<svg width="380" height="24"><rect width="380" height="24" fill="white"/><text x="4" y="17" font-size="14">${engine} ${mode} native ${time.toFixed(2)}s</text></svg>`);
      const tile = await sharp({ create:{ width:380,height:244,channels:4,background:'white' } }).composite([{input:label,left:0,top:0},{input:crop,left:0,top:24}]).png().toBuffer();
      tiles.push({ input:tile,left:(n%3)*380,top:Math.floor(n/3)*244 });
      index.push({engine,mode,time,raw:file.split('/react-md3e/')[1],contact:`test-results/ui-review/2026-11-28/popover/images/${engine}-native-motion-contact.png`,crop:'unscaled native pixels (150,270)-(530,490); label added outside crop'});
      n += 1;
    }
  }
  await sharp({ create:{width:1140,height:Math.ceil(n/3)*244,channels:4,background:'white'} }).composite(tiles).png().toFile(`${dir}/images/${engine}-native-motion-contact.png`);
}
await writeFile(`${dir}/raw/native-frame-index.json`,JSON.stringify(index,null,2));
