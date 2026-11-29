import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { DialogActions as RootActions } from '@flaut-travel/react-md3e';
import { DialogActions } from '@flaut-travel/react-md3e/dialog';
import { readFile, writeFile } from 'node:fs/promises';

const dir = new URL('./', import.meta.url).pathname;
const element = createElement(DialogActions, { id: 'ssr-actions', stacked: true, 'data-probe': 'ssr' },
  createElement('button', { id: 'ssr-cancel', type: 'button' }, 'Cancel'),
  createElement('button', { id: 'ssr-confirm', type: 'button' }, 'Save'));
const markup = renderToString(element);
const emitted = await readFile('packages/react-md3e/dist/node/components/dialog/dialog-actions/dialog-actions.component.js', 'utf8');
const browserEmitted = await readFile('packages/react-md3e/dist/components/dialog/dialog-actions/dialog-actions.component.js', 'utf8');
await writeFile(`${dir}hydration.html`, `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>DialogActions SSR hydration</title></head><body><h1>Standalone SSR</h1><div id="root">${markup}</div><script type="module" src="./hydration-v1.tsx?v=1"></script></body></html>`);
await writeFile(`${dir}ssr-results.json`, JSON.stringify({ at: new Date().toISOString(), rootEqualsSubpath: RootActions === DialogActions, markup, nativeDiv: markup.startsWith('<div '), containsActions: markup.includes('data-stacked="true"'), nodeHasClientDirective: /use client/.test(emitted), browserHasClientDirective: /use client/.test(browserEmitted), imports: emitted.split('\n').filter((line) => line.startsWith('import ')) }, null, 2));
console.log(markup);
