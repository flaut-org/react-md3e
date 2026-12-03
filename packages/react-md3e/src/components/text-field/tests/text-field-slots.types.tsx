import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { TextField } from '../text-field.component';
import type { TextFieldControl, TextFieldSlotProps, TextFieldSlots } from '../text-field.types';

function Container(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const slots = {
  root: 'section',
  input: Container,
  htmlInput: 'input',
  inputLabel: 'label',
  formHelperText: 'p',
} satisfies TextFieldSlots;
export const slotProps = {
  root: (state) => ({ 'className': state.fullWidth ? 'full' : 'compact', 'data-state': state.variant }),
  input: { ref: createRef<HTMLDivElement>(), startAdornment: '→', inputRef: createRef<TextFieldControl>() },
  htmlInput: (state) => ({
    'maxLength': 20,
    'data-disabled': state.disabled,
    'onFocus': (event) => event.currentTarget.select(),
  }),
  inputLabel: { shrink: true, htmlFor: 'traveler', ref: createRef<HTMLLabelElement>() },
  formHelperText: { id: 'help', ref: createRef<HTMLParagraphElement>() },
} satisfies TextFieldSlotProps;
export const field = <TextField label="Traveler" slots={slots} slotProps={slotProps} />;

// @ts-expect-error Generic root styles are nested under slotProps.root.
export const invalidClass = <TextField label="Traveler" className="field" />;
// @ts-expect-error Native control ids are nested under slotProps.htmlInput.
export const invalidId = <TextField label="Traveler" id="field" />;
// @ts-expect-error Generic refs are nested under slotProps.root; inputRef stays an intentional alias.
export const invalidRef = <TextField label="Traveler" ref={createRef<HTMLDivElement>()} />;
// @ts-expect-error Native handlers belong to the control slot.
export const invalidFocus = <TextField label="Traveler" onFocus={() => {}} />;
// @ts-expect-error TextField has no select mode or inert select slot.
export const invalidSelectSlot = <TextField label="Traveler" slots={{ select: 'select' }} />;
// @ts-expect-error Control content remains owned by the field.
export const invalidInputChildren = <TextField label="Traveler" slotProps={{ htmlInput: { children: 'Override' } }} />;
