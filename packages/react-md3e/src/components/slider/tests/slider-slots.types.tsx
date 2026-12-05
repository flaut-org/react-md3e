import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Slider } from '../slider.component';
import type { SliderProps, SliderSlotProps, SliderSlots } from '../slider.types';
import { sliderClasses, sliderTokens } from '..';
import type { SliderClassKey, SliderTokenKey } from '..';

function NativeInput(props: ComponentPropsWithRef<'input'>) {
  return <input {...props} />;
}

export const slots: SliderSlots = {
  root: 'section',
  rail: 'span',
  track: 'span',
  thumb: 'div',
  input: NativeInput,
  mark: 'span',
  markLabel: 'span',
  valueLabel: 'span',
};

export const slotProps: SliderSlotProps = {
  root: (state) => ({
    'className': `size-${state.size}`,
    'style': { height: state.orientation === 'vertical' ? 300 : undefined },
    'dir': 'rtl',
    'ref': createRef<HTMLDivElement>(),
    'data-values': state.values.join(','),
    'aria-label': 'Level',
  }),
  rail: (state) => ({ 'data-part': state.part, 'data-bounds': `${state.from},${state.to}` }),
  track: (state) => ({ 'data-active': state.active, 'data-index': state.index }),
  thumb: (state) => ({ 'data-active': state.active, 'data-focused': state.focused, 'data-index': state.index }),
  input: (state) => ({
    'aria-label': `Handle ${state.index + 1}`,
    'data-current': state.value,
    'ref': createRef<HTMLInputElement>(),
    'onKeyDown': (event) => event.currentTarget.valueAsNumber.toFixed(),
  }),
  mark: (state) => ({ 'data-value': state.value, 'data-active': state.active }),
  markLabel: (state) => ({ 'title': String(state.value), 'data-mark-index': state.index }),
  valueLabel: (state) => ({ 'data-open': state.open, 'data-value': state.value, 'ref': createRef<HTMLSpanElement>() }),
};

export const composition = <Slider label="Level" defaultValue={25} slots={slots} slotProps={slotProps} />;
export const nativeInputLabel = <Slider slotProps={{ input: { 'aria-label': 'Input label' } }} />;
export const nativeRootLabel = <Slider slotProps={{ root: { 'aria-label': 'Root label' } }} />;
export const classKey: SliderClassKey = 'trackContainer';
export const tokenKey: SliderTokenKey = 'valueLabelLineHeight';
export const customized = (
  <Slider
    label="Custom value feedback"
    slotProps={{
      root: { style: { [sliderTokens.trackSize]: '30px', [sliderTokens.valueLabelLineHeight]: '40px' } },
      thumb: { className: sliderClasses.thumb },
    }}
  />
);

export function readonlyCustomization() {
  // @ts-expect-error The public class map is readonly.
  sliderClasses.root = 'custom-root';
  // @ts-expect-error The public token map is readonly.
  sliderTokens.trackSize = '--consumer-track-size';
}

// @ts-expect-error Native root props belong in slotProps.root.
export const topLevelClassName: SliderProps = { className: 'legacy' };
// @ts-expect-error Root refs belong in slotProps.root.
export const topLevelRef: SliderProps = { ref: createRef<HTMLDivElement>() };
// @ts-expect-error Generic DOM events belong in slotProps.root or the input slot.
export const topLevelKeyDown: SliderProps = { onKeyDown: () => {} };
// @ts-expect-error ARIA attributes are native slot props, not own Slider props.
export const topLevelAria: SliderProps = { 'aria-label': 'Legacy' };
// @ts-expect-error Generic ids belong in slotProps.root.
export const topLevelId: SliderProps = { id: 'legacy' };
// @ts-expect-error There is no catch-all data-attribute index on own props.
export const topLevelData: SliderProps = { 'data-testid': 'legacy' };
// @ts-expect-error Slots cannot replace owner-rendered children.
export const replacedChildren: SliderSlotProps = { valueLabel: { children: 'Custom' } };
// @ts-expect-error Slots cannot replace owner-rendered content with raw HTML.
export const unsafeContent: SliderSlotProps = { markLabel: { dangerouslySetInnerHTML: { __html: 'Custom' } } };
// @ts-expect-error Only actual Slider anatomy has named slots.
export const unknownSlot: SliderSlots = { control: 'div' };
