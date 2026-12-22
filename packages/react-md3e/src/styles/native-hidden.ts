import type { StyleObject } from './style-object.types';

export const nativeHidden = {
  '&[hidden]:not([hidden="until-found" i])': { display: 'none' },
} satisfies StyleObject;
