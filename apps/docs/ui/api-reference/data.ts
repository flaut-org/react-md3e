import { readFileSync } from 'node:fs';
import path from 'node:path';
import { cache } from 'react';

export interface PropInfo {
  name: string;
  type: string;
  description: string;
  defaultValue: string;
  required: boolean;
}

export const propData = cache((): Record<string, PropInfo[]> =>
  JSON.parse(readFileSync(path.join(process.cwd(), 'lib/api.generated.json'), 'utf8')),
);
