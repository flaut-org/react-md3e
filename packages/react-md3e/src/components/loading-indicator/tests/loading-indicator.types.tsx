import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { LoadingIndicator, loadingIndicatorClasses, loadingIndicatorTokens } from '..';
import type { LoadingIndicatorClassKey, LoadingIndicatorTokenKey } from '..';
import type {
  LoadingIndicatorOwnerState,
  LoadingIndicatorProps,
  LoadingIndicatorRootSlotProps,
  LoadingIndicatorSlotProps,
  LoadingIndicatorSlots,
} from '../loading-indicator.types';

function ForwardingSpan({ children, ...props }: ComponentPropsWithRef<'span'>) {
  return <span {...props}>{children}</span>;
}

const slots = { root: ForwardingSpan, rotor: 'span', shape: ForwardingSpan } satisfies LoadingIndicatorSlots;
const root = { 'aria-label': 'Loading', 'ref': createRef<HTMLSpanElement>() } satisfies LoadingIndicatorRootSlotProps;
const slotProps = {
  root,
  rotor: (state: LoadingIndicatorOwnerState) => ({ 'data-progress': state.fraction }),
  shape: { 'className': 'custom-shape', 'ref': createRef<HTMLSpanElement>(), 'data-contour': 'loading' },
} satisfies LoadingIndicatorSlotProps;

export const loading = (
  <LoadingIndicator variant="contained" color="tertiary" size={64} value={50} slots={slots} slotProps={slotProps} />
);
export const decorative = <LoadingIndicator slotProps={{ root: { 'aria-hidden': true } }} />;
export const labelled: LoadingIndicatorProps = { slotProps: { root: { 'aria-labelledby': 'operation-label' } } };
export const callbackLabel = (
  <LoadingIndicator slotProps={{ root: (state) => ({ 'aria-label': `Loading ${state.value ?? 'unknown'}` }) }} />
);

export const semanticClass: 'md3e-LoadingIndicator-shape' = loadingIndicatorClasses.shape;
export const stateClassKey: LoadingIndicatorClassKey = 'colorInherit';
export const designToken: '--md-comp-loading-indicator-size' = loadingIndicatorTokens.size;
export const designTokenKey: LoadingIndicatorTokenKey = 'containerColor';
export const customized = (
  <LoadingIndicator
    color="secondary"
    variant="contained"
    slotProps={{
      root: {
        'aria-label': 'Custom progress',
        'className': loadingIndicatorClasses.root,
        'style': {
          [loadingIndicatorTokens.size]: '3rem',
          [loadingIndicatorTokens.color]: 'rebeccapurple',
          [loadingIndicatorTokens.containerColor]: 'lavender',
          [loadingIndicatorTokens.borderRadius]: '12px',
        },
      },
      shape: { style: { opacity: 0.9 } },
    }}
  />
);

// @ts-expect-error Only documented semantic/configuration classes are public.
export const invalidClassKey: LoadingIndicatorClassKey = 'spinningFrame';
// @ts-expect-error The fixed choreography does not expose phase/sample controls.
export const invalidTokenKey: LoadingIndicatorTokenKey = 'phaseDuration';
// @ts-expect-error Public class maps are readonly.
loadingIndicatorClasses.root = 'custom';
// @ts-expect-error Public token maps are readonly.
loadingIndicatorTokens.color = '--custom';
// @ts-expect-error CSS custom properties do not permit misspelled ordinary CSS properties.
export const invalidCss = <LoadingIndicator slotProps={{ root: { ...root, style: { colro: 'purple' } } }} />;

// @ts-expect-error A non-decorative indicator must have a named root slot.
export const unnamed = <LoadingIndicator />;
// @ts-expect-error Native root props do not replace the required accessible name.
export const unnamedRoot = <LoadingIndicator slotProps={{ root: { id: 'loading' } }} />;
// @ts-expect-error A root callback must also return an accessible name or decorative state.
export const unnamedCallback = <LoadingIndicator slotProps={{ root: () => ({ id: 'loading' }) }} />;
// @ts-expect-error LoadingIndicator configurations are MD3 contained/uncontained.
export const invalid = <LoadingIndicator variant="filled" slotProps={{ root }} />;
// @ts-expect-error Generic native attributes belong to slotProps.root.
export const nativeId = <LoadingIndicator id="loading" slotProps={{ root }} />;
// @ts-expect-error Native ARIA naming belongs to slotProps.root.
export const nativeLabel: LoadingIndicatorProps = { 'aria-label': 'Loading', 'slotProps': { root } };
// @ts-expect-error Native classes belong to slotProps.root.
export const nativeClass = <LoadingIndicator className="loading" slotProps={{ root }} />;
// @ts-expect-error Native styles belong to slotProps.root.
export const nativeStyle = <LoadingIndicator style={{ color: 'red' }} slotProps={{ root }} />;
// @ts-expect-error Native refs belong to slotProps.root.
export const nativeRef = <LoadingIndicator ref={createRef<HTMLSpanElement>()} slotProps={{ root }} />;
// @ts-expect-error Generic DOM events belong to their slot.
export const nativeEvent = <LoadingIndicator onClick={() => undefined} slotProps={{ root }} />;
// @ts-expect-error A CSS contour has no SVG/circle slot.
export const invalidSlot = <LoadingIndicator slots={{ circle: 'circle' }} slotProps={{ root }} />;
// @ts-expect-error Progress semantics are component-owned.
export const invalidRole = <LoadingIndicator slotProps={{ root: { ...root, role: 'button' } }} />;
