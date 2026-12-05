import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { ButtonGroup } from '../button-group.component';
import { buttonGroupClasses } from '../button-group.classes';
import type { ButtonGroupClassKey } from '../button-group.classes';
import { buttonGroupTokens } from '../button-group.tokens';
import type { ButtonGroupTokenKey } from '../button-group.tokens';
import type {
  ButtonGroupOwnerState,
  ButtonGroupProps,
  ButtonGroupRootSlotProps,
  ButtonGroupSlotProps,
  ButtonGroupSlots,
} from '../button-group.types';

function ForwardingRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

const named = { root: { 'aria-label': 'Travel options' } } as const;

export const slots: ButtonGroupSlots = { root: ForwardingRoot };
export const slotProps: ButtonGroupSlotProps = {
  root: (state) => {
    const mode: 'single' | 'multiple' | 'none' = state.selectionMode;
    const orientation: 'horizontal' | 'vertical' = state.orientation;
    const supplied: string | readonly string[] | null | undefined = state.value;

    return {
      'aria-label': 'Travel options',
      'id': 'travel-options',
      'dir': 'rtl',
      'className': mode,
      'data-orientation-copy': orientation,
      'data-supplied-value': typeof supplied === 'string' ? supplied : '',
      'style': { padding: 8 },
      'ref': createRef<HTMLDivElement>(),
      'onKeyDown': (event) => event.currentTarget.focus(),
    };
  },
};
export const composed = (
  <ButtonGroup value={null} slots={slots} slotProps={slotProps}>
    Content
  </ButtonGroup>
);
export const nativeRoot = (
  <ButtonGroup slots={{ root: 'section' }} slotProps={{ root: { 'aria-labelledby': 'travel-heading' } }} />
);
export const stableRoot: 'md3e-ButtonGroup-root' = buttonGroupClasses.root;
export const stableState: ButtonGroupClassKey = 'connected';
export const gapToken: '--md-comp-button-group-gap' = buttonGroupTokens.gap;
export const growthToken: ButtonGroupTokenKey = 'activeButtonFlexGrow';
export const customizedGroup = (
  <ButtonGroup
    selectionMode="none"
    slotProps={{
      root: {
        'aria-label': 'Actions',
        'className': 'action-group',
        'style': { [buttonGroupTokens.gap]: '0.5rem', [buttonGroupTokens.buttonFlexGrow]: 2, maxWidth: '30rem' },
      },
    }}
  />
);

// @ts-expect-error Primitive-owned selection is not a parent styling state.
export const unsupportedState: ButtonGroupClassKey = 'selected';
// @ts-expect-error Button owns its color presentation; the parent owns coupled geometry.
export const unsupportedToken: ButtonGroupTokenKey = 'containerColor';
// @ts-expect-error Class maps retain readonly literal values.
buttonGroupClasses.root = 'other';
// @ts-expect-error Token maps retain readonly literal values.
buttonGroupTokens.gap = '--other';
// @ts-expect-error Supporting CSS custom properties must not allow misspelled ordinary properties.
export const invalidStyle: ButtonGroupRootSlotProps = { 'aria-label': 'Actions', 'style': { gaap: '1rem' } };

export const configuration: ButtonGroupOwnerState = {
  children: 'Content',
  variant: 'connected',
  size: 'small',
  buttonVariant: 'tonal',
  disabled: false,
  allowEmpty: false,
  fullWidth: false,
  orientation: 'horizontal',
  selectionMode: 'single',
  value: null,
  defaultValue: undefined,
  onChange: undefined,
};

// @ts-expect-error Native classes belong in slotProps.root.
export const topClassName: ButtonGroupProps = { slotProps: named, className: 'legacy' };
// @ts-expect-error Native refs belong in slotProps.root.
export const topRef: ButtonGroupProps = { slotProps: named, ref: createRef<HTMLDivElement>() };
// @ts-expect-error Native direction belongs in slotProps.root.
export const topDirection: ButtonGroupProps = { slotProps: named, dir: 'rtl' };
// @ts-expect-error Generic DOM events belong in slotProps.root.
export const topFocus: ButtonGroupProps = { slotProps: named, onFocus: () => {} };
// @ts-expect-error Native IDs belong in slotProps.root.
export const topId: ButtonGroupProps = { slotProps: named, id: 'legacy' };
// @ts-expect-error The accessible name belongs in slotProps.root.
export const topAria: ButtonGroupProps = { 'slotProps': named, 'aria-label': 'legacy' };
// @ts-expect-error No broad native data-attribute index is inherited.
export const topData: ButtonGroupProps = { 'slotProps': named, 'data-testid': 'legacy' };
// @ts-expect-error An accessible name on the native root is required.
export const unnamed: ButtonGroupProps = {};
// @ts-expect-error Both naming alternatives cannot be omitted.
export const unnamedRoot: ButtonGroupRootSlotProps = { id: 'travel' };
// @ts-expect-error MUI grouped is child styling, not a host slot on the parent.
export const inertGrouped: ButtonGroupSlots = { grouped: ForwardingRoot };
// @ts-expect-error Owner-rendered content cannot be replaced through native root props.
export const content: ButtonGroupSlotProps = { root: { 'aria-label': 'Travel', 'children': 'Override' } };
export const rawHtml: ButtonGroupSlotProps = {
  root: {
    'aria-label': 'Travel',
    // @ts-expect-error Raw HTML cannot replace the grouping content.
    'dangerouslySetInnerHTML': { __html: 'Override' },
  },
};
