import { IconButton } from '../icon-button.component';
import { iconButtonClasses } from '../icon-button.classes';
import type { IconButtonClassKey } from '../icon-button.classes';
import { iconButtonTokens } from '../icon-button.tokens';
import type { IconButtonTokenKey } from '../icon-button.tokens';

export const parts: IconButtonClassKey[] = ['root', 'container', 'icon', 'selected', 'widthWide'];
export const controls: IconButtonTokenKey[] = ['iconSize', 'height', 'tonalSelectedColor', 'disabledIconColor'];

const style = {
  [iconButtonTokens.iconSize]: '28px',
  [iconButtonTokens.height]: '62px',
};

export const customized = (
  <IconButton slotProps={{ root: { 'aria-label': 'Save', 'className': iconButtonClasses.root, style } }}>
    <svg />
  </IconButton>
);

// @ts-expect-error The private ripple implementation is not a public structural styling key.
export const invalidPart: IconButtonClassKey = 'ripple';
// @ts-expect-error Unknown design controls are not accepted by the token key union.
export const invalidToken: IconButtonTokenKey = 'arbitraryCss';
// @ts-expect-error The semantic class object is readonly.
iconButtonClasses.root = 'another-root';
// @ts-expect-error The public token identifiers are readonly.
iconButtonTokens.height = '--another-height';
