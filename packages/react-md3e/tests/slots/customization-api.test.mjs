import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import postcss from 'postcss';

const library = await import('@flaut-travel/react-md3e');
const root = fileURLToPath(new URL('../../../../', import.meta.url));
const inventory = JSON.parse(await readFile(path.join(root, 'docs/slots/components.json'), 'utf8'));
const manifest = JSON.parse(await readFile(path.join(root, 'packages/react-md3e/package.json'), 'utf8'));
const packageRoot = path.join(root, 'packages/react-md3e');
const reference = await readFile(path.join(root, 'docs/customization-classes.md'), 'utf8');

async function readCssTree(file, visited = new Set()) {
  const absolute = path.resolve(packageRoot, file);

  if (visited.has(absolute)) {
    return '';
  }

  visited.add(absolute);

  const css = await readFile(absolute, 'utf8');
  const imports = [...css.matchAll(/@import\s+['"]([^'"]+)['"]/g)];
  const children = await Promise.all(
    imports.map((match) => readCssTree(path.resolve(path.dirname(absolute), match[1]), visited)),
  );

  if (imports.length === 0) {
    assert.match(css.trim(), /^@layer md3e\s*\{[\s\S]*\}$/, `Unlayered library CSS: ${file}`);
  }

  return `${css}\n${children.join('\n')}`;
}

const allCss = await readCssTree(manifest.exports['./styles.css']);

for (const entry of inventory) {
  const prefix = entry.name[0].toLowerCase() + entry.name.slice(1);

  test(`CSS-API ${entry.name} publishes stable documented classes and consumed component tokens`, async () => {
    const classes = library[`${prefix}Classes`];
    const tokens = library[`${prefix}Tokens`];
    const document = await readFile(path.join(root, entry.document), 'utf8');

    assert.ok(classes && typeof classes === 'object', `Missing ${prefix}Classes root export.`);
    assert.ok(tokens && typeof tokens === 'object', `Missing ${prefix}Tokens root export.`);
    assert.ok(Object.keys(classes).length > 0, `${entry.name} must have real semantic classes.`);

    for (const [key, value] of Object.entries(classes)) {
      assert.equal(value, `md3e-${entry.name}-${key}`);
      assert.ok(reference.includes(value), `The complete generated reference must enumerate ${value}.`);
      assert.ok(
        document.includes(`\`${key}\``) || document.includes(`.${key}`),
        `${entry.document} must describe the semantic class key ${key}.`,
      );
    }

    for (const [key, value] of Object.entries(tokens)) {
      assert.match(value, /^--md-comp-[a-z][a-z0-9-]+$/);
      assert.ok(document.includes(key), `${entry.document} must document token ${key}.`);
      assert.ok(allCss.includes(`var(${value}`), `Public token ${prefix}Tokens.${key} is not consumed by CSS.`);
    }

    const owner = entry.file.split('/')[3] === 'theme' ? 'theme-provider' : entry.file.split('/')[4];
    const target = manifest.exports[`./${owner}`];

    if (target && typeof target === 'object') {
      const subpath = await import(`@flaut-travel/react-md3e/${owner}`);

      assert.equal(subpath[`${prefix}Classes`], classes, `${owner} subpath must export the same class object.`);
      assert.equal(subpath[`${prefix}Tokens`], tokens, `${owner} subpath must export the same token object.`);
    }
  });
}

test('CSS-LAYER every automatic private asset and compatibility closure uses the same named layer', async () => {
  for (const [name, target] of Object.entries(manifest.exports)) {
    if (name.endsWith('/styles.css') || name === './styles.css') {
      await readCssTree(target);
    }
  }
});

test('CSS-NOSHADOW library skins never declare public child override defaults', () => {
  postcss.parse(allCss).walkDecls((declaration) => {
    assert.ok(
      !declaration.prop.startsWith('--md-comp-'),
      `Public override ${declaration.prop} is shadowed by a library default; use a private context fallback.`,
    );
  });
});

test('CSS-TOKENS public component controls never collide across component namespaces', () => {
  const names = new Map();

  for (const entry of inventory) {
    const prefix = entry.name[0].toLowerCase() + entry.name.slice(1);

    for (const [key, value] of Object.entries(library[`${prefix}Tokens`] ?? {})) {
      const identity = `${prefix}Tokens.${key}`;

      assert.ok(!names.has(value), `${identity} collides with ${names.get(value)} at ${value}.`);
      names.set(value, identity);
    }
  }
});

test('CSS-CONTEXTS every declared private composition channel has a real CSS consumer', () => {
  postcss.parse(allCss).walkDecls((declaration) => {
    if (declaration.prop.startsWith('--_md3e-context-')) {
      assert.ok(allCss.includes(`var(${declaration.prop}`), `Unused composition default ${declaration.prop}.`);
    }
  });
});
