import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Autocomplete } from '../autocomplete.component';
import type { AutocompleteSlotProps, AutocompleteSlots, AutocompleteRenderInputParams } from '../autocomplete.types';
import { TextField } from '../../text-field/text-field.component';
import { Chip } from '../../chip/chip.component';
import { Button } from '../../button/button.component';

function DivPart(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

function ButtonPart(props: ComponentPropsWithRef<'button'>) {
  return <button {...props} type="button" />;
}

export const slots = {
  root: 'section',
  listbox: DivPart,
  paper: DivPart,
  popper: DivPart,
  clearIndicator: ButtonPart,
  popupIndicator: ButtonPart,
  status: DivPart,
  chip: Chip,
} satisfies AutocompleteSlots;
export const slotProps = {
  root: (state) => ({
    'ref': createRef<HTMLDivElement>(),
    'id': 'city',
    'className': state.fullWidth ? 'full' : 'compact',
    'data-query': state.inputValue,
    'onKeyDownCapture': (event) => event.currentTarget.focus(),
  }),
  listbox: { 'ref': createRef<HTMLDivElement>(), 'aria-label': 'City results' },
  paper: { className: 'paper', style: { maxHeight: 400 } },
  popper: (state) => ({ 'data-open': state.open }),
  clearIndicator: { ref: createRef<HTMLButtonElement>(), title: 'Clear selection' },
  popupIndicator: (state) => ({ 'data-open': state.open, 'aria-label': state.open ? 'Hide cities' : 'Show cities' }),
  status: { 'data-testid': 'city-status' },
  chip: (state) => ({ 'shape': 'expressive', 'data-multiple': state.multiple, 'style': { maxWidth: 120 } }),
} satisfies AutocompleteSlotProps<string>;
export const composed = <Autocomplete options={['Paris']} label="City" slots={slots} slotProps={slotProps} />;
export const libraryIndicator = <Autocomplete options={['Paris']} label="City" slots={{ popupIndicator: Button }} />;
export const composedField = (
  <Autocomplete
    options={['Paris']}
    label="City"
    renderInput={(params) => (
      <TextField
        {...params}
        slots={{ ...params.slots, root: 'section', inputLabel: 'label' }}
        slotProps={{ ...params.slotProps, htmlInput: { ...params.slotProps.htmlInput, id: 'city-control' } }}
      />
    )}
  />
);

export const inputAdapters = (params: AutocompleteRenderInputParams) => {
  const requiredAdapters = { input: params.slots.input, htmlInput: params.slots.htmlInput };

  return <TextField {...params} slots={requiredAdapters} />;
};

// @ts-expect-error Generic root styling belongs to slotProps.root.
export const invalidClass = <Autocomplete options={['Paris']} label="City" className="city" />;
// @ts-expect-error Native root ids belong to slotProps.root; control ids belong to renderInput's htmlInput slot.
export const invalidId = <Autocomplete options={['Paris']} label="City" id="city" />;
// @ts-expect-error Native refs belong to slotProps.root; inputRef is the intentional control alias.
export const invalidRef = <Autocomplete options={['Paris']} label="City" ref={createRef<HTMLDivElement>()} />;
// @ts-expect-error Native focus events belong to the relevant slot.
export const invalidFocus = <Autocomplete options={['Paris']} label="City" onFocus={() => {}} />;
// @ts-expect-error There is no inert input slot: TextField owns input composition through renderInput.
export const invalidInputSlot = <Autocomplete options={['Paris']} label="City" slots={{ input: 'input' }} />;
export const invalidListChildren = (
  // @ts-expect-error The option collection remains component-owned.
  <Autocomplete options={['Paris']} label="City" slotProps={{ listbox: { children: 'Replacement options' } }} />
);
