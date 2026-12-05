import { createRef } from 'react';
import { DialogTitle } from '../dialog-title.component';
import { dialogTitleClasses } from '../dialog-title.classes';
import type { DialogTitleClassKey } from '../dialog-title.classes';
import { dialogTitleTokens } from '../dialog-title.tokens';
import type { DialogTitleTokenKey } from '../dialog-title.tokens';
import type { ComponentStyle } from '../../../../styles/component-style.types';

export const titleClass: 'md3e-DialogTitle-root' = dialogTitleClasses.root;
export const stateClass: 'md3e-DialogTitle-hasIcon' = dialogTitleClasses.hasIcon;
export const classKey: DialogTitleClassKey = 'icon';
export const fontToken: '--md-comp-dialog-title-font-size' = dialogTitleTokens.fontSize;
export const tokenKey: DialogTitleTokenKey = 'paddingBlock';
export const style: ComponentStyle = {
  [dialogTitleTokens.fontSize]: '31px',
  [dialogTitleTokens.paddingBlock]: '10px 14px',
  [dialogTitleTokens.iconSize]: '32px',
  color: 'rebeccapurple',
};
export const customized = (
  <DialogTitle
    icon="◆"
    slots={{ root: 'h3', icon: 'i' }}
    slotProps={{
      root: { className: dialogTitleClasses.root, style, ref: createRef<HTMLHeadingElement>() },
      icon: ({ hasIcon }) => ({ style: { [dialogTitleTokens.iconGap]: hasIcon ? '18px' : '0px' } }),
    }}
  >
    Choose a journey
  </DialogTitle>
);

// @ts-expect-error Class maps expose only finite, documented native/prop state targets.
export const unknownClass: DialogTitleClassKey = 'focused';
// @ts-expect-error Token keys expose only useful consumed controls.
export const unknownToken: DialogTitleTokenKey = 'animationDuration';
// @ts-expect-error Public class constants are readonly literals.
dialogTitleClasses.root = 'private-hash';
// @ts-expect-error Public token constants are readonly literals.
dialogTitleTokens.fontSize = '--different-token';
// @ts-expect-error Ordinary CSS spelling remains checked alongside custom properties.
export const invalidStyle: ComponentStyle = { fontWieght: 600 };
