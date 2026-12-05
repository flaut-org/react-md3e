import { createRef } from 'react';
import { Divider, dividerClasses, dividerTokens } from '..';
import type { DividerClassKey, DividerTokenKey } from '..';
import type { ComponentStyle } from '../../../styles/component-style.types';

export const rootClass: 'md3e-Divider-root' = dividerClasses.root;
export const verticalClass: 'md3e-Divider-vertical' = dividerClasses.vertical;
export const colorToken: '--md-comp-divider-color' = dividerTokens.color;
export const classKey: DividerClassKey = 'flexItem';
export const tokenKey: DividerTokenKey = 'insetSize';
export const style: ComponentStyle = {
  [dividerTokens.color]: '#123456',
  [dividerTokens.thickness]: '3px',
  [dividerTokens.insetSize]: '24px',
  marginBlock: 4,
};
export const customized = (
  <Divider
    orientation="vertical"
    variant="middle"
    flexItem
    slotProps={{ root: { className: dividerClasses.root, style, ref: createRef<HTMLHRElement>() } }}
  />
);
export const inlineTokens = (
  <Divider slotProps={{ root: { style: { [dividerTokens.color]: '#654321', [dividerTokens.thickness]: '2px' } } }} />
);
export const callbackTokens = (
  <Divider
    slotProps={{
      root: ({ decorative }) => ({ style: { [dividerTokens.insetSize]: decorative ? '8px' : '24px' } }),
    }}
  />
);

// @ts-expect-error Class keys are finite; Divider does not invent interactive state.
export const unknownClass: DividerClassKey = 'focused';
// @ts-expect-error Token keys are finite and match consumed controls.
export const unknownToken: DividerTokenKey = 'unusedWidth';
// @ts-expect-error Public class maps are readonly.
dividerClasses.root = 'private-hash';
// @ts-expect-error Public token maps are readonly.
dividerTokens.color = '--other-color';
// @ts-expect-error Reusable token styles still reject misspelled native properties.
export const invalidStyle: ComponentStyle = { backgroundColro: 'red' };
