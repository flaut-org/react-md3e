import assert from 'node:assert/strict';
import { readFile, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import prettier from 'prettier';

const root = fileURLToPath(new URL('../', import.meta.url));
const inventory = JSON.parse(await readFile(path.join(root, 'docs/slots/components.json'), 'utf8'));
const check = process.argv.includes('--check');
const start = '<!-- customization-contract:start -->';
const end = '<!-- customization-contract:end -->';
const groups = new Map();
const owners = {
  'extended-fab': 'fab',
  'fab-menu': 'fab',
  'radio-group': 'radio',
  'range-calendar': 'calendar',
  'date-field': 'date-pickers',
  'date-range-field': 'date-pickers',
  'date-picker': 'date-pickers',
  'date-range-picker': 'date-pickers',
  'navigation-bar': 'navigation',
  'navigation-rail': 'navigation',
  'navigation-drawer': 'navigation',
  'navigation-item': 'navigation',
};

async function literalMap(file, name) {
  try {
    const source = await readFile(path.join(root, file), 'utf8');
    const object = new RegExp(`export const ${name} = \\{([\\s\\S]*?)\\} as const;`).exec(source);

    assert.ok(object, `${file}: ${name} must remain an explicit readonly literal map.`);

    return [...object[1].matchAll(/(?:^|\n)\s*(\w+):\s*'([^']+)'/g)].map((match) => [match[1], match[2]]);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }

    throw error;
  }
}

function purpose(document, value, key) {
  const rows = document.split('\n').filter((line) => line.startsWith('|'));
  const row =
    rows.find((line) => line.includes(`\`${value}\``)) ??
    rows.find((line) => {
      const first = line.split(/(?<!\\)\|/)[1] ?? '';

      return first.includes(`\`${key}\``) || first.includes(`.${key}`);
    });

  if (!row) {
    const paragraph = document
      .split(/\n\s*\n/)
      .find((text) => !text.includes('|') && (text.includes(`\`${key}\``) || text.includes(`.${key}`)));

    if (paragraph) {
      return paragraph.replaceAll('\n', ' ').trim();
    }
  }

  return (
    row
      ?.split(/(?<!\\)\|/)
      .slice(2, -1)
      .map((cell) => cell.trim())
      .filter((cell) => !cell.includes(value))
      .join(' — ') || 'See the authoritative slot guide for its native target, state or fallback.'
  );
}

function table(entries, document, heading) {
  return [
    `| Key | ${heading} | Target, state or fallback |`,
    '| --- | --- | --- |',
    ...entries.map(([key, value]) => `| \`${key}\` | \`${value}\` | ${purpose(document, value, key)} |`),
  ].join('\n');
}

async function save(file, content) {
  const filepath = path.join(root, file);
  const options = { ...(await prettier.resolveConfig(filepath)), filepath, parser: 'markdown' };
  const formatted = await prettier.format(content, options);
  const current = await readFile(filepath, 'utf8').catch(() => '');

  if (check) {
    assert.equal(current, formatted, `${file} is stale; run npm run docs:customization.`);
  } else if (current !== formatted) {
    await writeFile(filepath, formatted);
  }
}

const reference = [
  '# Component class and token reference',
  '',
  'Generated from the explicit public class/token maps and authoritative slot guides by',
  '`npm run docs:customization`. Do not edit this generated view directly. See',
  '[CSS customization](customization.md) for layers, inheritance and compatibility.',
  '',
];

for (const entry of inventory) {
  const prefix = entry.name[0].toLowerCase() + entry.name.slice(1);
  const document = await readFile(path.join(root, entry.document), 'utf8');
  const classes = await literalMap(entry.file.replace('.component.tsx', '.classes.ts'), `${prefix}Classes`);
  const tokens = await literalMap(entry.file.replace('.component.tsx', '.tokens.ts'), `${prefix}Tokens`);
  const section = [
    `### ${entry.name}`,
    '',
    `Export: \`${prefix}Classes\`. [Authoritative slot and class contract](../slots/${path.basename(entry.document)}).`,
    '',
    table(classes, document, 'Stable class'),
    '',
    ...(tokens.length ? [`Export: \`${prefix}Tokens\`.`, '', table(tokens, document, 'CSS custom property'), ''] : []),
  ].join('\n');

  reference.push(section.replace('### ', '## ').replace('../slots/', 'slots/'));

  const owner = entry.file.split('/')[4];
  const guide = `docs/components/${owners[owner] ?? owner}.md`;

  const hasGuide = await access(path.join(root, guide)).then(
    () => true,
    () => false,
  );

  if (hasGuide) {
    if (!groups.has(guide)) {
      groups.set(guide, []);
    }

    groups.get(guide).push(section);
  }
}

for (const [file, sections] of groups) {
  const content = await readFile(path.join(root, file), 'utf8');
  const from = content.indexOf(start);
  const to = content.indexOf(end, from);

  assert.ok(from >= 0 && to >= from, `${file}: missing generated customization section markers.`);

  const header =
    '## CSS customization\n\nSee [the accepted contract](../customization.md) for the md3e layer, native slot styling,\nphysical DOM inheritance and token precedence. This generated reference lists the versioned\nsemantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.\n\n';

  await save(
    file,
    `${content.slice(0, from)}${start}\n\n${header}${sections.join('\n')}\n${end}${content.slice(to + end.length)}`,
  );
}

await save('docs/customization-classes.md', `${reference.join('\n')}\n`);
process.stdout.write(
  `Customization reference ${check ? 'checked' : 'updated'} for ${inventory.length} public components.\n`,
);
