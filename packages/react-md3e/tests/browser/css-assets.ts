import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

/** Load the real emitted CSS closure for inert DOM fixtures; public CSS entries are @import manifests. */
export function readCss(entry: URL, visited = new Set<string>()): string {
  if (visited.has(entry.href)) {
    return '';
  }

  visited.add(entry.href);

  const source = readFileSync(entry, 'utf8');
  const css = source.replace(/@import\s+(['"])([^'"]+)\1\s*;/g, (_rule, _quote, relative: string) =>
    readCss(new URL(relative, entry), visited),
  );

  assert.doesNotMatch(css, /@import\s/, `Unsupported unresolved CSS import in test asset ${entry.href}`);

  return css;
}
