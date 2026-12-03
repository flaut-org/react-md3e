import type { FunctionComponent, Ref } from 'react';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import type { SlotPropsValue } from '../../internal/slots/slots.types';
import type { TextFieldOwnerState, TextFieldProps } from '../text-field/text-field.types';
import type { DateEntryTextFieldSlotProps } from './date-entry-slots.types';

interface RefProps {
  readonly ref?: Ref<HTMLElement> | undefined;
}

function mergeFieldSlot<Props extends RefProps>(
  first: SlotPropsValue<Props, TextFieldOwnerState> | undefined,
  second: SlotPropsValue<Props, TextFieldOwnerState> | undefined,
): SlotPropsValue<Props, TextFieldOwnerState> | undefined {
  if (!first) {
    return second;
  }

  if (!second) {
    return first;
  }

  return (state) => {
    const previous = resolveSlotProps(first, state)!;
    const next = resolveSlotProps(second, state)!;
    const merged = mergeSlotProps<FunctionComponent<Props>>(previous, next);
    const ref = mergeSlotRefs(previous.ref, next.ref);

    return { ...merged, ...(ref ? { ref } : {}) } as Props;
  };
}

/** Merge logical TextField configuration while retaining all nested native handlers and refs. */
export function mergeDateEntryFieldProps(
  base: TextFieldProps,
  extra: DateEntryTextFieldSlotProps = {},
): TextFieldProps {
  const root = mergeFieldSlot(base.slotProps?.root, extra.slotProps?.root);
  const input = mergeFieldSlot(base.slotProps?.input, extra.slotProps?.input);
  const htmlInput = mergeFieldSlot(base.slotProps?.htmlInput, extra.slotProps?.htmlInput);
  const inputLabel = mergeFieldSlot(base.slotProps?.inputLabel, extra.slotProps?.inputLabel);
  const formHelperText = mergeFieldSlot(base.slotProps?.formHelperText, extra.slotProps?.formHelperText);
  const legacyInput = mergeSlotProps<FunctionComponent<NonNullable<TextFieldProps['inputProps']>>>(
    base.inputProps ?? {},
    extra.inputProps,
  );
  const legacyContainer = mergeSlotProps<FunctionComponent<NonNullable<TextFieldProps['InputProps']>>>(
    base.InputProps ?? {},
    extra.InputProps,
  );

  const inputRef = mergeSlotRefs(base.inputRef, extra.inputRef);
  const legacyInputRef = mergeSlotRefs(base.inputProps?.ref, extra.inputProps?.ref);
  const containerRef = mergeSlotRefs(base.InputProps?.ref, extra.InputProps?.ref);

  return {
    ...base,
    ...extra,
    ...(inputRef ? { inputRef } : {}),
    inputProps: { ...legacyInput, ...(legacyInputRef ? { ref: legacyInputRef } : {}) },
    InputProps: { ...legacyContainer, ...(containerRef ? { ref: containerRef } : {}) },
    InputLabelProps: { ...base.InputLabelProps, ...extra.InputLabelProps },
    slots: { ...base.slots, ...extra.slots },
    slotProps: {
      ...(root ? { root } : {}),
      ...(input ? { input } : {}),
      ...(htmlInput ? { htmlInput } : {}),
      ...(inputLabel ? { inputLabel } : {}),
      ...(formHelperText ? { formHelperText } : {}),
    },
  };
}
