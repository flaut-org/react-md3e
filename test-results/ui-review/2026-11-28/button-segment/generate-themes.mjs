import { createTheme } from '@flaut-travel/react-md3e/theme';
import fs from 'node:fs/promises';
for (const [name,options] of Object.entries({standard:{sourceColor:'#6750a4',motionScheme:'standard'},forest:{sourceColor:'#006c4c'}})) {
  await fs.writeFile(new URL(`./${name}-theme.json`,import.meta.url),JSON.stringify(createTheme(options)));
}
