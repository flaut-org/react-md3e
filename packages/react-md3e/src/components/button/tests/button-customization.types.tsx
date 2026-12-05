import { Button, buttonClasses, buttonTokens } from '..';
import type { ButtonClassKey, ButtonTokenKey } from '..';

export const labelClass: 'md3e-Button-label' = buttonClasses.label;
export const fontToken: '--md-comp-button-label-font-size' = buttonTokens.labelFontSize;
export const classKey: ButtonClassKey = 'loadingIndicator';
export const tokenKey: ButtonTokenKey = 'tonalSelectedColor';
export const customization = (
  <Button slotProps={{ root: { className: buttonClasses.fullWidth }, label: { className: 'flight-label' } }} />
);

// @ts-expect-error Class keys identify documented semantic parts and states.
export const privatePart: ButtonClassKey = 'rippleInk';
// @ts-expect-error Private calculation variables are not supported component tokens.
export const privateToken: ButtonTokenKey = '--_height';
// @ts-expect-error Public class maps are readonly.
buttonClasses.label = 'other-class';
// @ts-expect-error Public token maps are readonly.
buttonTokens.height = '--other-token';
