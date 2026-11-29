import { readFile, writeFile } from 'node:fs/promises';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { Skeleton } from '@flaut-travel/react-md3e/skeleton';
const paths = [
  'packages/react-md3e/dist/components/skeleton/skeleton.component.js',
  'packages/react-md3e/dist/components/skeleton/skeleton.styles.js',
  'packages/react-md3e/dist/node/components/skeleton/skeleton.component.js',
  'packages/react-md3e/dist/node/components/skeleton/skeleton.styles.js',
  'apps/next-fixture/app/essentials/page.tsx',
];
const inspected = await Promise.all(paths.map(async (path) => {
  const text = await readFile(path, 'utf8');
  return { path, useClient: /["']use client["']/.test(text), imports: text.match(/^import[^;]+;/gm), hasHooks: /useState|useEffect|useLayoutEffect/.test(text), hasDynamicStyles: /insertRule|createElement\(["']style|CSSStyleSheet|adoptedStyleSheets/.test(text) };
}));
const html = renderToStaticMarkup(createElement(Skeleton, { variant: 'rounded', width: 160, height: 40, animation: false, hidden: true, id: 'server-probe' }));
await writeFile('test-results/ui-review/2026-11-28/skeleton/raw/artifact-check.json', JSON.stringify({ inspected, nativeNodeSSR: html }, null, 2));
console.log(JSON.stringify({ inspected, nativeNodeSSR: html }, null, 2));
