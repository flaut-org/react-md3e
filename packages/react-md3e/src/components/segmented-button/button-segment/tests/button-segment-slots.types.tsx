import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { ButtonSegment } from '../button-segment.component';
import { SegmentedButton } from '../../segmented-button.component';
import { buttonSegmentClasses, buttonSegmentTokens } from '../..';
import type { ButtonSegmentClassKey, ButtonSegmentTokenKey } from '../..';
import type { ComponentStyle } from '../../../../styles/component-style.types';
import type {
  ButtonSegmentOwnerState,
  ButtonSegmentProps,
  ButtonSegmentSlotProps,
  ButtonSegmentSlots,
} from '../../segmented-button.types';

function NativeButton(props: ComponentPropsWithRef<'button'>) {
  return <button type="button" {...props} />;
}

function NativeSpan(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} />;
}

export const slots: ButtonSegmentSlots = {
  root: NativeButton,
  container: 'span',
  ripple: NativeSpan,
  content: 'span',
  iconContainer: 'span',
  selectedIcon: 'span',
  icon: 'span',
  label: 'strong',
  input: 'input',
};
export const slotProps: ButtonSegmentSlotProps = {
  root: ({ selected, value, disabled }) => ({
    'id': `view-${value}`,
    'data-selected': selected,
    'data-unavailable': disabled,
    'className': 'view-option',
    'style': { 'minWidth': 80, [buttonSegmentTokens.outlineWidth]: '2px', '--consumer-state': 1 },
    'ref': createRef<HTMLButtonElement>(),
    'onClick': (event) => event.preventDefault(),
  }),
  container: { title: 'Visual surface' },
  ripple: { ref: createRef<HTMLSpanElement>() },
  content: ({ readOnly }) => ({ 'data-locked': readOnly }),
  iconContainer: { className: 'icon-container' },
  selectedIcon: { title: 'Selected' },
  icon: { 'data-part': 'ordinary-icon' },
  label: ({ selectionMode }) => ({ 'data-mode': selectionMode }),
  input: { 'ref': createRef<HTMLInputElement>(), 'data-hidden-form-value': true },
};
export const props: ButtonSegmentProps = { value: 'week', icon: '◇', slots, slotProps, children: 'Week' };
export const selected: ButtonSegmentOwnerState['selected'] = true;
export const classKey: ButtonSegmentClassKey = 'selected';
export const tokenKey: ButtonSegmentTokenKey = 'outlineWidth';
export const selectedClass: 'md3e-ButtonSegment-selected' = buttonSegmentClasses.selected;
export const outlineWidthToken: '--md-comp-button-segment-outline-width' = buttonSegmentTokens.outlineWidth;
export const inheritedDesign: ComponentStyle = {
  [buttonSegmentTokens.iconSize]: '24px',
  [buttonSegmentTokens.contentGap]: '10px',
  [buttonSegmentTokens.labelFontWeight]: 600,
};
export const namedIconOnly = (
  <SegmentedButton name="view" slotProps={{ root: { 'aria-label': 'View' } }}>
    <ButtonSegment {...props} />
    <ButtonSegment value="day" icon="→" slotProps={{ root: { 'aria-label': 'Day' } }} />
  </SegmentedButton>
);

// @ts-expect-error Stable class maps are readonly.
buttonSegmentClasses.root = 'md3e-ButtonSegment-root';
// @ts-expect-error Supported design-control maps are readonly.
buttonSegmentTokens.outlineWidth = '--md-comp-button-segment-outline-width';
// @ts-expect-error Browser-derived focus does not add a mirrored styling class.
export const invalidClassKey: ButtonSegmentClassKey = 'focused';
// @ts-expect-error Private motion samples are not design controls.
export const invalidTokenKey: ButtonSegmentTokenKey = 'animationSample';
// @ts-expect-error Native styles still reject misspelled ordinary CSS properties.
export const invalidStyle: ComponentStyle = { minWidht: 80 };
// @ts-expect-error Custom properties accept strings/numbers, not booleans.
export const invalidTokenValue: ComponentStyle = { [buttonSegmentTokens.iconSize]: false };

// @ts-expect-error The group owns selected state.
export const ownSelected: ButtonSegmentProps = { value: 'day', selected: true };
// @ts-expect-error Native refs belong in the root slot.
export const nativeRef: ButtonSegmentProps = { value: 'day', ref: createRef<HTMLButtonElement>() };
// @ts-expect-error Native names belong in the root slot.
export const nativeLabel: ButtonSegmentProps = { 'value': 'day', 'aria-label': 'Day' };
// @ts-expect-error Native IDs belong in the root slot.
export const nativeId: ButtonSegmentProps = { value: 'day', id: 'day' };
// @ts-expect-error Native style belongs in the root slot.
export const nativeStyle: ButtonSegmentProps = { value: 'day', style: { width: 80 } };
// @ts-expect-error Native class names belong in the root slot.
export const nativeClassName: ButtonSegmentProps = { value: 'day', className: 'day' };
// @ts-expect-error Native direction belongs in the root slot.
export const nativeDirection: ButtonSegmentProps = { value: 'day', dir: 'rtl' };
// @ts-expect-error Generic click handlers belong in the root slot.
export const nativeClick: ButtonSegmentProps = { value: 'day', onClick: () => undefined };
// @ts-expect-error Generic keyboard handlers belong in the root slot.
export const nativeKeyDown: ButtonSegmentProps = { value: 'day', onKeyDown: () => undefined };
// @ts-expect-error A segment's own value is required.
export const noValue: ButtonSegmentProps = { children: 'Day' };
// @ts-expect-error The root content is owned by the segment.
export const slotChildren: ButtonSegmentSlotProps = { root: { children: 'Replacement' } };
// @ts-expect-error Raw HTML cannot override the owned label.
export const slotHtml: ButtonSegmentSlotProps = { label: { dangerouslySetInnerHTML: { __html: 'Replacement' } } };
// @ts-expect-error A MUI selected CSS state class is not an additional host slot.
export const fakeSlot: ButtonSegmentSlots = { selected: 'span' };
