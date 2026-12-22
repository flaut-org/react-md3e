import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { posix } from 'node:path';
import { parseArgs } from 'node:util';
import { mergeProcessCovs } from '@bcoe/v8-coverage';
import remapping from '@jridgewell/remapping';
import { decodedMap, FlattenMap } from '@jridgewell/trace-mapping';
import { CoverageReport } from 'monocart-coverage-reports';

const builds = [
  ['http://127.0.0.1:3100/_next/static/chunks/', 'apps/next-fixture/.next/static/chunks'],
  ['http://127.0.0.1:6106/', 'storybook-static'],
  ['http://127.0.0.1:3200/', 'packages/react-md3e/tests/vite-consumer/dist'],
  ['md3e://inline/', 'test-results/e2e-coverage/inline'],
];
const { values } = parseArgs({ options: { shards: { type: 'string' } } });
const shardCount = Number(values.shards ?? 0);
const workers = globSync('test-results/e2e-coverage/worker-*.json').sort();

assert.ok(Number.isInteger(shardCount) && shardCount >= 0, 'Invalid shard count.');
assert.ok(workers.length, 'No Chromium worker counters found.');

for (let shard = 1; shard <= shardCount; shard += 1) {
  assert.ok(
    workers.some((file) => file.includes(`worker-${shard}-`)),
    `Missing counters for shard ${shard}.`,
  );
}

const { result } = mergeProcessCovs(workers.map((file) => ({ result: JSON.parse(readFileSync(file, 'utf8')) })));
const scripts = new Map(result.map((entry) => [entry.url, entry]));
const entries = [];
const report = new CoverageReport({ outputDir: 'coverage/e2e', entryFilter: () => true, cleanCache: true });

await report.loadConfig('mcr.config.mjs');

function packageSourceMap(file) {
  const input = JSON.parse(readFileSync(file, 'utf8'));
  const map = input.sections ? decodedMap(new FlattenMap(input)) : input;
  const sources = map.sources.map((name) =>
    name.startsWith('turbopack:///[project]/')
      ? name.slice('turbopack:///[project]/'.length)
      : posix.join(posix.dirname(file), name),
  );

  if (!sources.some((name) => /^packages\/react-md3e\/(src|dist)\//.test(name))) {
    return undefined;
  }

  // Turbopack already maps to TypeScript. Vite maps to the package's compiled modules.
  return remapping({ ...map, sources }, (name) =>
    name.startsWith('packages/react-md3e/dist/') ? JSON.parse(readFileSync(`${name}.map`, 'utf8')) : null,
  );
}

for (const [url, directory] of builds) {
  const maps = new Set(globSync('**/*.js.map', { cwd: directory }).map((path) => path.replaceAll('\\', '/')));
  let mapped = 0;

  if (!url.startsWith('md3e:')) {
    assert.ok(maps.size, `Rebuild ${directory} with MD3E_E2E_COVERAGE=1.`);
  }

  for (const path of globSync('**/*.js', { cwd: directory }).sort()) {
    const asset = path.replaceAll('\\', '/');
    const script = scripts.get(url + asset);

    if (script) {
      const file = `${directory}/${asset}`;
      const source = readFileSync(file, 'utf8');
      const mapName = source.match(/\/\/# sourceMappingURL=([\w.-]+\.js\.map)\s*$/)?.[1];
      const map = mapName ? posix.join(posix.dirname(asset), mapName) : `${asset}.map`;
      const sourceMap = maps.has(map) && packageSourceMap(`${directory}/${map}`);

      if (sourceMap) {
        entries.push({ ...script, source, sourceMap });
        mapped += 1;
      }
    }
  }

  if (shardCount) {
    assert.ok(mapped, `No library scripts mapped from ${directory}.`);
  }

  process.stdout.write(`${directory}: ${mapped} mapped scripts\n`);
}

await report.add(entries);

const coverage = await report.generate();

assert.ok(coverage?.summary.lines.covered, 'No browser coverage mapped to library sources.');
