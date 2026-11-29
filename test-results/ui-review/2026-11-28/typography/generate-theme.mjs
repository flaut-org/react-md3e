import { writeFile } from 'node:fs/promises';
import { createTheme, themeToCss } from '@flaut-travel/react-md3e/theme';

const out = new URL('./', import.meta.url);
const theme = createTheme({
  sourceColor: '#386a20',
  typography: {
    brandFontFamily: 'Georgia, serif',
    plainFontFamily: 'Arial, sans-serif',
    bodyLarge: { fontSize: 19, lineHeight: 29, letterSpacing: 0.8 },
    bodyLargeEmphasized: { fontSize: 21, lineHeight: 31, fontWeight: 600, letterSpacing: 0.3 },
  },
});
await writeFile(new URL('custom-theme.css', out), themeToCss(theme, { selector: '.audit-custom' }));
await writeFile(new URL('custom-theme.json', out), JSON.stringify(theme, null, 2));
await writeFile(new URL('default-theme.json', out), JSON.stringify(createTheme(), null, 2));
console.log(JSON.stringify({ node: process.version, cssVariables: Object.keys(theme.cssVariables).length, themeRoles: Object.keys(theme.typography).length }));
