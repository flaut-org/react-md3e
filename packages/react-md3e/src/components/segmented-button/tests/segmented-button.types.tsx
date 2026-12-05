import { createRef } from 'react';
import { SegmentedButton } from '../segmented-button.component';
import { ButtonSegment } from '../button-segment/button-segment.component';
import { segmentedButtonClasses, segmentedButtonTokens } from '..';
import type { SegmentedButtonClassKey, SegmentedButtonTokenKey } from '..';
import type {
  ButtonSegmentProps,
  SegmentedButtonOwnerState,
  SegmentedButtonProps,
  SegmentedButtonRootSlotProps,
  SegmentedButtonSlotProps,
  SegmentedButtonSlots,
} from '../segmented-button.types';

export const single = (
  <SegmentedButton
    slotProps={{ root: { 'aria-label': 'View', 'ref': createRef<HTMLDivElement>() } }}
    defaultValue="week"
    onChange={(_event, value) => value?.toUpperCase() === 'DAY'}
  >
    <ButtonSegment value="day" slotProps={{ root: { ref: createRef<HTMLButtonElement>() } }}>
      Day
    </ButtonSegment>
    <ButtonSegment value="week">Week</ButtonSegment>
  </SegmentedButton>
);
export const multiple = (
  <SegmentedButton
    slots={{ root: 'section' }}
    slotProps={{
      root: (state) => ({
        'aria-label': 'Filters',
        'dir': 'rtl',
        'data-readonly': state.readOnly,
        'onKeyDown': (event) => event.currentTarget.focus(),
      }),
    }}
    selectionMode="multiple"
    value={['direct'] as const}
    onChange={(_event, value) => value.includes('direct')}
    name="filters"
    form="search"
  >
    <ButtonSegment value="direct" icon="→">
      Direct
    </ButtonSegment>
    <ButtonSegment value="bag" icon="◇" slotProps={{ root: { 'aria-label': 'Baggage' } }} disableRipple />
  </SegmentedButton>
);
export const nullable: SegmentedButtonProps = {
  slotProps: { root: { 'aria-label': 'View' } },
  value: null,
  allowEmpty: true,
};
export const rootProps: SegmentedButtonRootSlotProps = {
  'aria-labelledby': 'view-heading',
  'ref': createRef<HTMLDivElement>(),
  'className': 'calendar-view',
  'style': { minWidth: 200, [segmentedButtonTokens.outlineWidth]: '2px' },
};
export const slotProps: SegmentedButtonSlotProps = { root: rootProps };
export const slots: SegmentedButtonSlots = { root: 'section' };
export const selectedValue: SegmentedButtonOwnerState['value'] = ['day'];
export const classKey: SegmentedButtonClassKey = 'fullWidth';
export const tokenKey: SegmentedButtonTokenKey = 'outlineWidth';
export const fullWidthClass: 'md3e-SegmentedButton-fullWidth' = segmentedButtonClasses.fullWidth;
export const outlineWidthToken: '--md-comp-segmented-button-outline-width' = segmentedButtonTokens.outlineWidth;

// @ts-expect-error Semantic class maps are readonly.
segmentedButtonClasses.root = 'md3e-SegmentedButton-root';
// @ts-expect-error Component token maps are readonly.
segmentedButtonTokens.outlineWidth = '--md-comp-segmented-button-outline-width';
// @ts-expect-error Unimplemented semantic class keys are not public.
export const invalidClassKey: SegmentedButtonClassKey = 'focused';
// @ts-expect-error Private animation details are not design controls.
export const invalidTokenKey: SegmentedButtonTokenKey = 'animationSample';

// @ts-expect-error A group name belongs on a required root slot.
export const missingName: SegmentedButtonProps = { value: 'day' };
// @ts-expect-error Native IDs belong on slotProps.root.
export const nativeId: SegmentedButtonProps = { slotProps, id: 'view' };
// @ts-expect-error Native styles belong on slotProps.root.
export const nativeStyle: SegmentedButtonProps = { slotProps, style: { width: 200 } };
// @ts-expect-error Native accessible names belong on slotProps.root.
export const nativeName: SegmentedButtonProps = { slotProps, 'aria-label': 'View' };
// @ts-expect-error Native direction belongs on slotProps.root.
export const nativeDirection: SegmentedButtonProps = { slotProps, dir: 'rtl' };
// @ts-expect-error Native refs belong on slotProps.root.
export const nativeRef: SegmentedButtonProps = { slotProps, ref: createRef<HTMLDivElement>() };
// @ts-expect-error Native events belong on slotProps.root.
export const nativeEvent: SegmentedButtonProps = { slotProps, onKeyDown: () => {} };
// @ts-expect-error The root must provide one accessible naming attribute.
export const unnamedRoot: SegmentedButtonRootSlotProps = { id: 'view' };
// @ts-expect-error Children are component-owned rather than native slot payload.
export const slotChildren: SegmentedButtonRootSlotProps = { 'aria-label': 'View', 'children': 'Replaced' };
// @ts-expect-error A grouped CSS class is not an independently rendered slot.
export const groupedSlot: SegmentedButtonSlots = { grouped: 'section' };
// @ts-expect-error Multiple selection requires an array.
export const invalidMultiple: SegmentedButtonProps = { slotProps, selectionMode: 'multiple', value: 'day' };
// @ts-expect-error Single selection requires a scalar.
export const invalidSingle: SegmentedButtonProps = { slotProps, value: ['day'] };
// @ts-expect-error Segments require stable values.
export const missingValue = <ButtonSegment>Day</ButtonSegment>;
// @ts-expect-error Selection is owned by the group.
export const childSelection: ButtonSegmentProps = { value: 'day', selected: true };
// @ts-expect-error Segmented buttons use the baseline outlined design.
export const invalidVariant: SegmentedButtonProps = { slotProps, variant: 'contained' };
// @ts-expect-error There is no ordinary action selection mode.
export const invalidAction: SegmentedButtonProps = { slotProps, selectionMode: 'none' };
// @ts-expect-error Segments cannot submit or reset a form.
export const invalidType: ButtonSegmentProps = { value: 'day', type: 'submit' };
