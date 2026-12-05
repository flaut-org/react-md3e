import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { SplitButton } from '../split-button.component';
import { splitButtonClasses, splitButtonTokens } from '..';
import type { SplitButtonClassKey, SplitButtonTokenKey } from '..';
import type { SplitButtonProps, SplitButtonSlotProps, SplitButtonSlots } from '../split-button.types';

function NativeButton(props: ComponentPropsWithRef<'button'>) {
  return <button {...props} type="button" />;
}

export const slots: SplitButtonSlots = {
  root: 'section',
  button: NativeButton,
  menuButton: NativeButton,
  icon: 'svg',
  startIcon: 'i',
  label: 'span',
  loadingIndicator: 'span',
  portal: 'div',
  backdrop: 'div',
  positioner: 'div',
  paper: 'section',
  list: 'section',
};
export const nativeParts: SplitButtonSlotProps = {
  root: (state) => ({ 'dir': 'rtl', 'data-size': state.size, 'ref': createRef<HTMLDivElement>() }),
  button: (state) => ({
    type: 'submit',
    name: 'intent',
    value: state.loading ? 'pending' : 'publish',
    ref: createRef<HTMLButtonElement>(),
    onClick: (event) => event.currentTarget.checkValidity(),
  }),
  menuButton: { 'data-toggle': '', 'ref': createRef<HTMLButtonElement>() },
  icon: { 'ref': createRef<SVGSVGElement>(), 'data-glyph': '' },
  startIcon: { className: 'leading' },
  label: (state) => ({ title: state.disabled ? 'Unavailable' : 'Publish' }),
  loadingIndicator: { 'data-pending': '' },
  portal: (state) => ({ 'data-open': state.open, 'data-placement': state.menuState.placement }),
  backdrop: { className: 'overlay' },
  positioner: (state) => ({ 'data-open': state.menuState.open }),
  paper: { 'aria-label': 'Publishing choices', 'ref': createRef<HTMLDivElement>() },
  list: (state) => ({ 'data-open': state.open }),
};
export const example = (
  <SplitButton menuButtonLabel="More options" menu="Choices" slots={slots} slotProps={nativeParts}>
    Publish
  </SplitButton>
);
export const stableClass: 'md3e-SplitButton-menuButton' = splitButtonClasses.menuButton;
export const popupClassKey: SplitButtonClassKey = 'paper';
export const stableToken: '--md-comp-split-button-inner-shape' = splitButtonTokens.innerShape;
export const geometryTokenKey: SplitButtonTokenKey = 'primaryPaddingInlineStart';
export const customized = (
  <SplitButton
    menuButtonLabel="More options"
    menu="Choices"
    slotProps={{
      root: {
        className: splitButtonClasses.root,
        style: { [splitButtonTokens.gap]: '0.5rem', [splitButtonTokens.iconStrokeWidth]: 3, maxWidth: '30rem' },
      },
    }}
  >
    Publish
  </SplitButton>
);
// @ts-expect-error Menu owns live popup state; there is no mirrored parent open class.
export const unsupportedState: SplitButtonClassKey = 'open';
// @ts-expect-error Menu owns popup presentation, not the connected-button geometry owner.
export const unsupportedToken: SplitButtonTokenKey = 'popupColor';
// @ts-expect-error Class identifiers are readonly literals.
splitButtonClasses.root = 'other';
// @ts-expect-error Token identifiers are readonly literals.
splitButtonTokens.gap = '--other';
// @ts-expect-error Accepting custom properties does not accept misspelled ordinary styles.
export const invalidCss: SplitButtonSlotProps = { root: { style: { gaap: '1rem' } } };
// @ts-expect-error Native group attributes belong in slotProps.root.
export const topId: SplitButtonProps = { id: 'legacy', children: 'Publish', menu: 'Choices', menuButtonLabel: 'More' };
export const topRef: SplitButtonProps = {
  // @ts-expect-error Native root refs belong in slotProps.root.
  ref: createRef<HTMLDivElement>(),
  children: 'Publish',
  menu: 'Choices',
  menuButtonLabel: 'More',
};
export const topKey: SplitButtonProps = {
  // @ts-expect-error Generic DOM keyboard handlers belong in the relevant native slot.
  onKeyDown: () => {},
  children: 'Publish',
  menu: 'Choices',
  menuButtonLabel: 'More',
};
export const topClass: SplitButtonProps = {
  // @ts-expect-error Class/style apply to native slots, not the group own API.
  className: 'legacy',
  children: 'Publish',
  menu: 'Choices',
  menuButtonLabel: 'More',
};
// @ts-expect-error No unimplemented transition protocol is exposed.
export const transition: SplitButtonSlots = { transition: 'div' };
// @ts-expect-error The group owns its children.
export const owned: SplitButtonSlotProps = { root: { children: 'Other' } };
