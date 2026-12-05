import { createRef } from 'react';
import { Dialog, dialogClasses, dialogTokens } from '..';
import type { DialogClassKey, DialogTokenKey } from '..';
import type { ComponentStyle } from '../../../styles/component-style.types';

export const paperClass: 'md3e-Dialog-paper' = dialogClasses.paper;
export const stateClass: 'md3e-Dialog-scrollPaper' = dialogClasses.scrollPaper;
export const shapeToken: '--md-comp-dialog-border-radius' = dialogTokens.borderRadius;
export const classKey: DialogClassKey = 'maxWidthFalse';
export const tokenKey: DialogTokenKey = 'fullScreenBoxShadow';
export const style: ComponentStyle = {
  [dialogTokens.containerColor]: '#123456',
  [dialogTokens.minWidth]: '240px',
  [dialogTokens.borderRadius]: '14px',
  [dialogTokens.zIndex]: 1500,
  marginBlock: 0,
};
export const customized = (
  <Dialog
    open
    fullScreen
    maxWidth="md"
    slotProps={{
      root: { className: dialogClasses.root, style, ref: createRef<HTMLDivElement>() },
      backdrop: { style: { [dialogTokens.backdropColor]: 'rgb(0 0 0 / 40%)' } },
      container: ({ fullScreen }) => ({ style: { [dialogTokens.viewportPadding]: fullScreen ? '0px' : '20px' } }),
      paper: { style: { [dialogTokens.fontSize]: '15px' }, ref: createRef<HTMLDivElement>() },
    }}
  />
);

// @ts-expect-error Primitive/browser transition state is not a public synchronized class key.
export const unknownClass: DialogClassKey = 'opening';
// @ts-expect-error Token keys are finite, useful controls.
export const unknownToken: DialogTokenKey = 'unusedDuration';
// @ts-expect-error Literal class exports are readonly.
dialogClasses.root = 'private-hash';
// @ts-expect-error Literal token exports are readonly.
dialogTokens.borderRadius = '--different-token';
// @ts-expect-error Native CSS property spelling remains checked alongside custom properties.
export const invalidStyle: ComponentStyle = { backgroundColro: 'red' };
