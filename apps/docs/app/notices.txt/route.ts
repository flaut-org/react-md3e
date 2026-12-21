import { readFileSync } from 'node:fs';
import path from 'node:path';

export const dynamic = 'force-static';

const notices = [
  ['react-md3e', '../../packages/react-md3e/LICENSE'],
  ['Bundled and adapted sources', '../../packages/react-md3e/THIRD_PARTY_NOTICES.md'],
  ['matraic/m3e', '../../packages/react-md3e/licenses/m3e.txt'],
  ['Material UI', '../../packages/react-md3e/licenses/mui-material.txt'],
  ['Material Symbols Rounded, Google Material Icons and AndroidX', 'public/material-symbols-license.txt'],
  ['Roboto', '../../node_modules/@fontsource/roboto/LICENSE'],
  ['Roboto Flex', '../../node_modules/@fontsource-variable/roboto-flex/LICENSE'],
  ['JetBrains Mono', '../../node_modules/@fontsource-variable/jetbrains-mono/LICENSE'],
  ['Material Color Utilities', '../../node_modules/@material/material-color-utilities/LICENSE'],
  ['Base UI', '../../node_modules/@base-ui/react/LICENSE'],
  ['Base UI utilities', '../../node_modules/@base-ui/utils/LICENSE'],
  ['React', '../../node_modules/react/LICENSE'],
  ['React DOM', '../../node_modules/react-dom/LICENSE'],
  ['Next.js', '../../node_modules/next/license.md'],
] as const;

export function GET() {
  const text = notices
    .map(([name, file]) => `${name}\n\n${readFileSync(path.resolve(process.cwd(), file), 'utf8')}`)
    .join('\n\n');

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
