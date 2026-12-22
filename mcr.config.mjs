import { transformWithEsbuild } from 'vite';

const source = 'packages/react-md3e/src';
const packageFiles = {
  '**/tests/**': false,
  '**/{index,*.types,*.styles,*.generated,*.d}.ts': false,
  [`${source}/**/*.{ts,tsx}`]: true,
};

export default {
  outputDir: 'coverage/unit',
  reports: ['lcovonly', 'text-summary'],
  entryFilter: {
    '**/packages/react-md3e/dist/**/*.js': true,
    '**/react-md3e-*/runtime.mjs': true,
    '**/packages/react-md3e/src/**/*.{ts,tsx}': true,
  },
  all: {
    dir: source,
    async transformer(entry) {
      const { code, map } = await transformWithEsbuild(entry.source, entry.sourcePath, { jsx: 'automatic' });

      Object.assign(entry, { source: code, sourceMap: map });
    },
  },
  sourceFilter: packageFiles,
  outputFilter: packageFiles,
};
