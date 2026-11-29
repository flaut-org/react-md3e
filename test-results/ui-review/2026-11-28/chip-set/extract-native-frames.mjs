import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const ffmpeg = '/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const sources = JSON.parse(await readFile(path.join(dir, 'results-v2.json'), 'utf8'));
const frameDir = path.join(dir, 'artifacts/native-frames');
await mkdir(frameDir, { recursive: true });
const metadata = [];
for (const mode of ['normal', 'reduced']) {
  const video = path.join(dir, sources.motion[mode].video);
  for (const seconds of [0.60, 0.70, 0.80, 0.90, 1.05, 2.60, 2.70, 2.80, 2.90, 3.00]) {
    const file = path.join(frameDir, `${mode}-${seconds.toFixed(2)}.png`);
    const result = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-i', video, '-ss', String(seconds), '-frames:v', '1', '-y', file], { encoding: 'utf8' });
    metadata.push({ mode, video: path.relative(dir, video), seconds, file: path.relative(dir, file), exitCode: result.status, error: result.stderr });
  }
}
await writeFile(path.join(dir, 'native-frame-extraction.json'), JSON.stringify({ at: new Date().toISOString(), frames: metadata }, null, 2));
