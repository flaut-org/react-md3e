import { createRef } from 'react';
import { ChipSet, chipSetClasses, chipSetTokens } from '../..';
import type { ChipSetClassKey, ChipSetTokenKey } from '../..';
import type { ComponentStyle } from '../../../../styles/component-style.types';

export const classKey: ChipSetClassKey = 'root';
export const tokenKey: ChipSetTokenKey = 'rowGap';
export const style: ComponentStyle = {
  [chipSetTokens.columnGap]: '12px',
  [chipSetTokens.rowGap]: '24px',
  [chipSetTokens.paddingBlock]: '12px',
  [chipSetTokens.focusIndicatorColor]: '#234567',
  [chipSetTokens.focusIndicatorWidth]: '4px',
  [chipSetTokens.focusIndicatorOffset]: '5px',
};

export const customized = (
  <ChipSet
    orientation="vertical"
    slots={{ root: 'section' }}
    slotProps={{
      root: ({ disabled }) => ({
        'aria-label': 'Flight filters',
        'className': chipSetClasses.root,
        'style': { ...style, opacity: disabled ? 0.8 : 1 },
        'ref': createRef<HTMLDivElement>(),
      }),
    }}
  />
);

// @ts-expect-error Only real semantic parts have class keys.
export const unknownClass: ChipSetClassKey = 'item';
// @ts-expect-error ChipSet does not style child Chip labels.
export const unknownToken: ChipSetTokenKey = 'labelColor';
// @ts-expect-error Semantic class maps are readonly literals.
chipSetClasses.root = 'other-root';
// @ts-expect-error Token maps are readonly literals.
chipSetTokens.rowGap = '--other-gap';
// @ts-expect-error Native style stays in the root slot.
export const topStyle = <ChipSet style={style} slotProps={{ root: { 'aria-label': 'Filters' } }} />;
