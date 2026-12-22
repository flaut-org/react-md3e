import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'playwright/test';
import { build as viteBuild } from 'vite';

export async function build(options) {
  const outDir = 'test-results/e2e-coverage/inline';
  const bundle = await viteBuild({ ...options, build: { ...options.build, outDir, sourcemap: 'hidden' } });

  mkdirSync(outDir, { recursive: true });

  for (const { output } of [bundle].flat()) {
    for (const chunk of output) {
      if (chunk.type === 'chunk' && chunk.isEntry) {
        const name = `${test.info().config.shard?.current ?? 1}-${options.build.lib.name}.js`;

        chunk.code += `\n//# sourceURL=md3e://inline/${name}\n`;
        writeFileSync(join(outDir, name), chunk.code);
        writeFileSync(join(outDir, `${name}.map`), chunk.map.toString());
      }
    }
  }

  return bundle;
}
