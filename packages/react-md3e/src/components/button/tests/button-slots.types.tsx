import type { ComponentPropsWithRef } from 'react';
import { createRef } from 'react';
import { Button } from '../button.component';
import type { ButtonOwnerState, ButtonSlotProps, ButtonSlots } from '../button.types';

function Root(props: ComponentPropsWithRef<'button'>) {
  return <button type="button" {...props} />;
}

export const slots: ButtonSlots = {
  root: Root,
  startIcon: 'span',
  endIcon: 'span',
  label: 'span',
  loadingIndicator: 'span',
};
export const slotProps: ButtonSlotProps = {
  root: (state) => ({
    'className': state.loading ? 'busy' : 'ready',
    'data-shape': state.shape,
    'ref': createRef<HTMLButtonElement>(),
    'onClick': (event) => event.currentTarget.focus(),
  }),
  startIcon: { 'className': 'start', 'data-testid': 'start-icon' },
  endIcon: { title: 'End icon' },
  label: (state) => ({ title: state.variant }),
  loadingIndicator: { style: { opacity: 0.8 } },
};
export const customized = (
  <Button slots={slots} slotProps={slotProps} startIcon="+" endIcon="→">
    Action
  </Button>
);
export const rootLink = (
  <Button href="/flights" slots={{ root: 'a' }} slotProps={{ root: { target: '_blank' } }}>
    Flights
  </Button>
);
export const rootState: ButtonOwnerState = {
  variant: 'tonal',
  size: 'medium',
  shape: 'round',
  disabled: false,
  loading: false,
  selected: true,
  fullWidth: false,
  disableRipple: false,
};

// @ts-expect-error Only implemented semantic parts are public slots.
export const unknownSlot = <Button slots={{ div: 'div' }} />;
// @ts-expect-error Native icon props are span props.
export const invalidIcon = <Button slotProps={{ startIcon: { href: '/home' } }} />;
export const invalidState: ButtonSlotProps = {
  // @ts-expect-error Slot callbacks use the MD3 owner state, not MUI contained values.
  root: (state: { variant: 'contained' }) => ({ title: state.variant }),
};
// @ts-expect-error Content belongs to Button's own children prop.
export const overrideContent = <Button slotProps={{ label: { children: 'Replacement' } }} />;

// @ts-expect-error Native props are nested to keep Button's own API discoverable.
export const topLevelId = <Button id="native-id" />;
// @ts-expect-error Native DOM handlers belong to the root slot.
export const topLevelHandler = <Button onClick={() => {}} />;
// @ts-expect-error Native styles belong to the root slot.
export const topLevelStyle = <Button className="custom" style={{ color: 'red' }} />;
// @ts-expect-error Native form submission semantics belong to the root slot.
export const topLevelType = <Button type="submit" />;
