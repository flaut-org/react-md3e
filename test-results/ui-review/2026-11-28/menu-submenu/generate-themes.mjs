import { createTheme } from '@flaut-travel/react-md3e/theme';
import { writeFile } from 'node:fs/promises';
await writeFile(new URL('./themes.json',import.meta.url),JSON.stringify({forest:createTheme({sourceColor:'#386a20'}),standard:createTheme({sourceColor:'#6750a4',motionScheme:'standard'})}));
