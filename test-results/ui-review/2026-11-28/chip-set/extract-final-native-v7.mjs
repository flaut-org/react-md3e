import { readFile, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const ffmpeg = '/Users/abriginets/Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac';
const r = JSON.parse(await readFile(path.join(dir, 'results-v4.json'), 'utf8'));
const output = [];
for (const engine of ['firefox', 'webkit']) {
  for (const mode of ['normal', 'reduced']) {
    const source = r.engines[engine][mode].video;
    const probe = spawnSync(ffmpeg, ['-hide_banner', '-i', path.join(dir, source)], { encoding: 'utf8' });
    const match = probe.stderr.match(/Duration: (\d+):(\d+):(\d+(?:\.\d+)?)/);
    if (!match) throw Error('Missing video duration');
    const duration = +match[1] * 3600 + +match[2] * 60 + +match[3];
    for (const tail of [.50, .30]) {
      const seconds = duration - tail;
      const file = `artifacts/native-frames/${engine}-${mode}-tail-${tail.toFixed(2)}.png`;
      const extraction = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-i', path.join(dir, source), '-ss', String(seconds), '-frames:v', '1', '-y', path.join(dir, file)], { encoding: 'utf8' });
      output.push({ source, duration, seconds, file, exitCode: extraction.status, error: extraction.stderr });
    }
  }
}
await writeFile(path.join(dir, 'native-frame-extraction-v7.json'), JSON.stringify({ at: new Date().toISOString(), frames: output }, null, 2));
