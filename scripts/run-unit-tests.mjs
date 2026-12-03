import { globSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const tests = globSync([
  'packages/react-md3e/src/**/tests/*.test.mjs',
  'packages/react-md3e/tests/slots/*.test.mjs',
]).sort();
const result = spawnSync(process.execPath, ['--test', ...process.argv.slice(2), ...tests], { stdio: 'inherit' });

if (result.error) {
  throw result.error;
}

process.exitCode = result.status ?? 1;
