import fs from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
const dir='test-results/ui-review/2026-11-28/date-range-picker';
await fs.mkdir(`${dir}/native-frames`,{recursive:true});
const times=[0.84,0.92,1.04,1.20,1.92,2.04,2.20,3.04,3.20,4.28,4.44,5.60,5.80,7.36,7.52];
for(const t of times)execFileSync('/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac',['-hide_banner','-loglevel','error','-ss',String(t),'-i',`${dir}/no-preference-native-motion.webm`,'-frames:v','1',`${dir}/native-frames/normal-${t.toFixed(2)}.png`]);
for(const t of[.84,.96,1.2,2.04,3.2,5.8])execFileSync('/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac',['-hide_banner','-loglevel','error','-ss',String(t),'-i',`${dir}/reduce-native-motion.webm`,'-frames:v','1',`${dir}/native-frames/reduced-${t.toFixed(2)}.png`]);
