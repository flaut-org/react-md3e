import { createTheme } from '@flaut-travel/react-md3e/theme';
import { writeFile } from 'node:fs/promises';
await writeFile(new URL('../themes.json', import.meta.url), JSON.stringify({ expressive: createTheme({ motionScheme: 'expressive' }), standard: createTheme({ motionScheme: 'standard' }), forest: createTheme({ sourceColor: '#13693b', motionScheme: 'expressive' }) }));
