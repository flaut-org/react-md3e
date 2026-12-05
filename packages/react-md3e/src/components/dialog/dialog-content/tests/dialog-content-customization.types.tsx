import { createRef } from 'react';
import { DialogContent } from '../dialog-content.component';
import { dialogContentClasses } from '../dialog-content.classes';
import type { DialogContentClassKey } from '../dialog-content.classes';
import { dialogContentTokens } from '../dialog-content.tokens';
import type { DialogContentTokenKey } from '../dialog-content.tokens';
import type { ComponentStyle } from '../../../../styles/component-style.types';

export const rootClass: 'md3e-DialogContent-root' = dialogContentClasses.root;
export const stateClass: 'md3e-DialogContent-dividers' = dialogContentClasses.dividers;
export const classKey: DialogContentClassKey = 'dividers';
export const paddingToken: '--md-comp-dialog-content-padding-block-start' = dialogContentTokens.paddingBlockStart;
export const tokenKey: DialogContentTokenKey = 'dividerColor';
export const style: ComponentStyle = {
  [dialogContentTokens.paddingBlockStart]: '20px',
  [dialogContentTokens.fontWeight]: 600,
  [dialogContentTokens.dividerWidth]: '2px',
  color: 'rebeccapurple',
};
export const customized = (
  <DialogContent
    dividers
    slots={{ root: 'section' }}
    slotProps={{
      root: ({ dividers }) => ({
        className: dividers ? dialogContentClasses.dividers : dialogContentClasses.root,
        style,
        ref: createRef<HTMLDivElement>(),
      }),
    }}
  >
    Journey details
  </DialogContent>
);

// @ts-expect-error Class keys are finite native/prop state targets, not browser-owned pseudo-states.
export const unknownClass: DialogContentClassKey = 'focused';
// @ts-expect-error Token keys expose supported skin controls, not runtime state.
export const unknownToken: DialogContentTokenKey = 'scrollPosition';
// @ts-expect-error Public class values are readonly literal constants.
dialogContentClasses.root = 'private-hash';
// @ts-expect-error Public token values are readonly literal constants.
dialogContentTokens.paddingBlockStart = '--different-token';
// @ts-expect-error Ordinary CSS spelling stays checked alongside custom properties.
export const invalidStyle: ComponentStyle = { fontWieght: 600 };
