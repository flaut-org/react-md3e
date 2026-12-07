import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import postcss from 'postcss';

const workspace = fileURLToPath(new URL('../', import.meta.url));
let rootOutput;
let rootSize;
let rootJsSize;
let chipSize;
let breadcrumbsSize;

for (const example of [
  'root',
  'subpath',
  'legacy',
  'button',
  'checkbox',
  'theme',
  'composition',
  'lazy',
  'chip',
  'chip-subpath',
  'chip-autocomplete',
  'breadcrumbs',
  'breadcrumbs-subpath',
  'root',
]) {
  execFileSync(
    process.execPath,
    ['node_modules/vite/bin/vite.js', 'build', '--config', 'packages/react-md3e/tests/vite-consumer/vite.config.ts'],
    {
      cwd: workspace,
      env: { ...process.env, MD3E_CSS_CASE: example },
      stdio: 'pipe',
    },
  );

  const directory = new URL(`../packages/react-md3e/tests/vite-consumer/dist/${example}/`, import.meta.url);
  const files = (await readdir(directory, { recursive: true })).sort();
  const output = await Promise.all(
    files
      .filter((file) => /\.(css|js|html)$/.test(file))
      .map(async (file) => [file, await readFile(new URL(file, directory), 'utf8')]),
  );
  const css = output
    .filter(([file]) => file.endsWith('.css'))
    .map(([, content]) => content)
    .join('\n');
  const bytes = Buffer.byteLength(css);
  // CSS imports are independent stylesheet instances (CSS Cascade 5 §2.2). Esbuild previously
  // folded duplicate unlayered rules in the legacy family-wrapper reference, but does not fold
  // identical named-layer blocks. Compare canonical payloads without changing the shipped CSS.
  // Automatic JS imports must still emit each block once; only the explicit legacy reference may
  // contain byte-identical repeated blocks, and its actual raw bytes retain the existing budget.
  const canonical = postcss.parse(css);
  const seenLayers = new Set();

  for (const node of [...canonical.nodes]) {
    if (node.type === 'atrule' && node.name === 'layer' && node.params === 'md3e') {
      const key = node.toString();

      if (seenLayers.has(key)) {
        assert.equal(example, 'legacy', 'Automatic CSS must not duplicate canonical layer assets.');
        node.remove();
      } else {
        seenLayers.add(key);
      }
    }
  }

  const canonicalCss = canonical.toString();
  const jsBytes = output
    .filter(([file]) => file.endsWith('.js'))
    .reduce((sum, [, content]) => sum + Buffer.byteLength(content), 0);

  assert.ok(bytes > 0, 'The bundler must select styled module exports.');
  assert.doesNotMatch(
    css,
    /data-morph|md3-calendar-enter|md3-slider-active|md3-loading-morph|md3e-(?:Shape|Calendar|Slider|LoadingIndicator)-/,
  );
  assert.equal(
    [...canonicalCss.matchAll(/@keyframes ripple-enter[\w-]*\s*\{/g)].length,
    example === 'theme' ? 0 : 1,
    'Shared ripple must be emitted once.',
  );

  if (example.startsWith('breadcrumbs')) {
    assert.match(css, /md3e-Breadcrumbs-list/);
    assert.match(css, /md3e-Button-text/);
    assert.match(css, /ripple-enter/);
    assert.doesNotMatch(css, /data-indicator|--md-comp-link-underline-color/);

    if (example === 'breadcrumbs') {
      breadcrumbsSize = bytes;
    } else {
      assert.equal(bytes, breadcrumbsSize, 'Breadcrumbs root and subpath imports must have identical CSS payloads.');
    }
  } else {
    assert.doesNotMatch(css, /md3e-Breadcrumbs-/, 'Unused Breadcrumbs CSS must tree-shake from other entries.');
  }

  assert.equal(
    [...css.matchAll(/--md-sys-color-primary:light-dark\(/g)].length,
    ['button', 'checkbox'].includes(example) ? 0 : 1,
    'Theme defaults must be emitted once.',
  );

  if (example === 'composition') {
    assert.match(css, /--md3e-menu-scale/);
    assert.match(css, /--_split-expanded-angle/);
    assert.match(css, /md3e-AppBar-search/, 'AppBar must carry its declared Search composition.');
    assert.match(css, /--_search-/);
  } else if (example !== 'chip-autocomplete') {
    assert.doesNotMatch(
      css,
      /--md3e-menu-scale|data-md3-app-bar|data-md3-field|md3e-(?:AppBar|TextField|Autocomplete|Search)-|--_search-|--_toolbar-container/,
    );
    assert.ok(bytes < 45_000, `Button/Checkbox CSS exceeded the 45 kB regression budget: ${bytes}`);
  }

  if (example.startsWith('chip')) {
    assert.match(css, /--_chip-radius/);
    assert.equal(
      [...css.matchAll(/--_chip-start:12px/g)].length,
      1,
      'Chip and Autocomplete must share one Chip stylesheet.',
    );
    assert.doesNotMatch(css, /md3-button-loading|data-md3-button-loading|data-morph|md3-calendar-enter/);

    if (example === 'chip') {
      chipSize = bytes;
    } else if (example === 'chip-subpath') {
      assert.equal(bytes, chipSize, 'Chip root and subpath imports must have identical CSS payloads.');
    } else {
      assert.match(css, /md3e-TextField-(?:inputLabel|htmlInput)/);
      assert.ok(bytes < 85_000, `Autocomplete with Chip exceeded its CSS budget: ${bytes}`);
    }
  } else if (example !== 'composition') {
    assert.doesNotMatch(css, /--_chip-radius/, 'Unused Chip CSS must tree-shake from root named imports.');
  }

  if (example === 'root') {
    if (rootOutput) {
      assert.deepEqual(output, rootOutput, 'Repeated builds must preserve asset names, CSS order and JavaScript.');
    }

    rootOutput = output;
    rootSize = bytes;
    rootJsSize = jsBytes;
  }

  if (example === 'subpath') {
    assert.equal(bytes, rootSize, 'Root named imports must tree-shake CSS as well as subpath imports.');
  }

  if (['button', 'theme'].includes(example)) {
    assert.doesNotMatch(css, /data-indicator|--_indicator-active/, 'Unused Checkbox presentation must be removed.');
  }

  if (['checkbox', 'theme'].includes(example)) {
    assert.doesNotMatch(
      css,
      /md3-button-loading|data-md3-button-loading/,
      'Unused Button presentation must be removed.',
    );
  }

  if (example === 'theme') {
    assert.ok(bytes < 17_000, 'ThemeProvider must not load component CSS.');
  }

  if (example === 'legacy') {
    assert.equal(
      Buffer.byteLength(canonicalCss),
      rootSize,
      'Automatic imports must preserve the canonical explicit CSS payload.',
    );
    assert.ok(rootJsSize <= jsBytes + 256, 'Automatic CSS must not add a JavaScript styling runtime.');
  }

  if (example === 'lazy') {
    const manifest = JSON.parse(await readFile(new URL('.vite/manifest.json', directory), 'utf8'));
    const entry = Object.values(manifest).find((chunk) => chunk.isEntry);

    assert.ok(entry.dynamicImports?.length > 0, 'The lazy component must keep a dynamic chunk.');
    assert.ok(Object.values(manifest).some((chunk) => chunk.isDynamicEntry && chunk.css?.length > 0));
  }

  process.stdout.write(
    `Vite ${example}: CSS ${bytes} bytes (${gzipSync(css).length} gzip), JS ${jsBytes} bytes; dependency/tree-shaking checks passed.\n`,
  );
}

// Additive DX cases: keep every existing comparison and budget above unchanged.
for (const example of ['linaria-customization', 'customization-maps']) {
  execFileSync(
    process.execPath,
    ['node_modules/vite/bin/vite.js', 'build', '--config', 'packages/react-md3e/tests/vite-consumer/vite.config.ts'],
    { cwd: workspace, env: { ...process.env, MD3E_CSS_CASE: example }, stdio: 'pipe' },
  );

  const directory = new URL(`../packages/react-md3e/tests/vite-consumer/dist/${example}/`, import.meta.url);
  const files = await readdir(directory, { recursive: true });
  const assets = await Promise.all(
    files
      .filter((file) => /\.(css|js)$/.test(file))
      .map(async (file) => [file, await readFile(new URL(file, directory), 'utf8')]),
  );
  const css = assets
    .filter(([file]) => file.endsWith('.css'))
    .map(([, content]) => content)
    .join('\n');
  const js = assets
    .filter(([file]) => file.endsWith('.js'))
    .map(([, content]) => content)
    .join('\n');

  assert.doesNotMatch(js, /@linaria|@wyw-in-js|componentValue/, 'Public customization must add no styling runtime.');

  if (example === 'customization-maps') {
    assert.equal(css, '', 'Importing public class/token constants alone must load no component CSS.');
    assert.ok(
      Buffer.byteLength(js) < 4096,
      'Constants-only imports must tree-shake React and component implementations.',
    );
    assert.match(js, /md3e-Button-root/);
    assert.match(js, /--md-comp-text-field-label-font-size/);
  } else {
    assert.match(css, /--md-comp-text-field-label-font-size:18px/);
    assert.match(css, /--md-comp-text-field-label-line-height:24px/);
    assert.match(css, /--md-comp-text-field-label-font-weight:700/);
    assert.match(css, /\.[\w-]+ \.md3e-TextField-inputLabel/);
    assert.ok(
      postcss
        .parse(css)
        .nodes.some(
          (node) =>
            node.type === 'rule' &&
            node.nodes.some((item) => item.type === 'decl' && item.prop === 'font-size' && item.value === '11px'),
        ),
      'Linaria must extract the ordinary single-class app override outside the library layer.',
    );
  }

  process.stdout.write(
    `Vite ${example}: CSS ${Buffer.byteLength(css)} bytes, JS ${Buffer.byteLength(js)} bytes; public-API extraction passed.\n`,
  );
}
