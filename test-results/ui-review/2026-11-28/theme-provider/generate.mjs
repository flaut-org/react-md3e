import { writeFile } from 'node:fs/promises';
import { createTheme, themeToCss } from '@flaut-travel/react-md3e/theme';

const dir = new URL('./', import.meta.url);
const themes = {
  default: createTheme(),
  a: createTheme({
    sourceColor: '#386a20',
    motionScheme: 'standard',
    typography: { brandFontFamily: 'Georgia, serif', plainFontFamily: 'Arial, sans-serif' },
    shape: { medium: 19 },
    breakpoints: { sm: 640, md: 1024 },
  }),
  b: createTheme({
    sourceColor: '#8b004d',
    typography: { brandFontFamily: 'Georgia, serif', plainFontFamily: 'Courier New, monospace' },
    shape: { medium: 11 },
    breakpoints: { sm: 650, md: 950 },
  }),
};
await writeFile(new URL('themes.json', dir), JSON.stringify(themes, null, 2));
await writeFile(new URL('class-theme.css', dir), themeToCss(themes.b, { selector: '.sheet-theme[data-md3-theme]' }));
console.log(JSON.stringify({ generatedAt: new Date().toISOString(), tokenCount: Object.keys(themes.default.cssVariables).length }));
