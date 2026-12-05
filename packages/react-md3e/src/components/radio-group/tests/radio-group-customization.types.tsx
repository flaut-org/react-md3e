import { createRef } from 'react';
import { RadioGroup, radioGroupClasses, radioGroupTokens } from '..';
import type { RadioGroupClassKey, RadioGroupTokenKey } from '..';

export const rootClass: 'md3e-RadioGroup-root' = radioGroupClasses.root;
export const rowClass: RadioGroupClassKey = 'row';
export const gapToken: '--md-comp-radio-group-gap' = radioGroupTokens.gap;
export const gapKey: RadioGroupTokenKey = 'gap';
export const customized = (
  <RadioGroup
    row
    slotProps={{
      root: (state) => ({
        'ref': createRef<HTMLDivElement>(),
        'className': state.row ? 'row-choices' : 'column-choices',
        'style': { [radioGroupTokens.gap]: '1rem', maxWidth: '30rem' },
        'aria-label': 'Cabin',
        'onKeyDown': (event) => event.currentTarget.focus(),
      }),
    }}
  />
);

// @ts-expect-error The class contract contains only native root and supplied row state.
export const unknownClass: RadioGroupClassKey = 'checked';
// @ts-expect-error Radio owns control presentation; the group owns layout only.
export const unknownToken: RadioGroupTokenKey = 'indicatorColor';
// @ts-expect-error Class maps are readonly literal constants.
radioGroupClasses.root = 'other';
// @ts-expect-error Token maps are readonly literal constants.
radioGroupTokens.gap = '--other';
// @ts-expect-error Custom properties must not allow misspelled ordinary CSS properties.
export const misspelledStyle = <RadioGroup slotProps={{ root: { style: { gaap: '1rem' } } }} />;
