import assert from 'node:assert/strict';
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

export async function loadBuildHelper(entryURL) {
  const outDir = realpathSync(mkdtempSync(resolve(tmpdir(), 'react-md3e-build-helper-')));
  const runtimePath = resolve(outDir, 'runtime.mjs');
  const previousNodeEnv = process.env.NODE_ENV;

  try {
    const result = await build({
      configFile: false,
      logLevel: 'error',
      build: { ssr: fileURLToPath(entryURL), outDir, sourcemap: 'inline', write: false, minify: false },
    });
    const entry = result.output.find((item) => item.type === 'chunk' && item.isEntry);

    assert.ok(entry, `Missing build helper entry for ${entryURL}`);
    writeFileSync(runtimePath, entry.code);

    return await import(pathToFileURL(runtimePath));
  } finally {
    if (previousNodeEnv === undefined) {
      Reflect.deleteProperty(process.env, 'NODE_ENV');
    } else {
      process.env.NODE_ENV = previousNodeEnv;
    }

    rmSync(outDir, { recursive: true, force: true });
  }
}
