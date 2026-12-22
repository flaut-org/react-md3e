import { transformWithEsbuild } from 'vite';

const source = 'packages/react-md3e/src';
const packageFiles = {
  '**/tests/**': false,
  '**/{index,*.config,*.types,*.generated,*.d}.ts': false,
  '**/*.{classes,constants,styles,tokens}.ts': false,
  [`${source}/components/menu-item-content/menu-item-selectors.ts`]: false,
  [`${source}/internal/breakpoints.ts`]: false,
  [`${source}/styles/{elevation,indicator-colors,native-hidden,surface-colors}.ts`]: false,
  [`${source}/tokens/shape-variants.ts`]: false,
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
