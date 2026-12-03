import type { ElementType, HTMLAttributes, InputHTMLAttributes, ReactNode, Ref } from 'react';
import type { SlotProps, SlotPropsValue } from '../../internal/slots/slots.types';

export type TextFieldVariant = 'filled' | 'outlined';
export type TextFieldControl = HTMLInputElement | HTMLTextAreaElement;
export type TextFieldInputProps = InputHTMLAttributes<TextFieldControl> &
  Readonly<Record<`data-${string}`, string | number | boolean | undefined>> & {
    readonly ref?: Ref<TextFieldControl>;
    readonly rows?: number;
  };
export type TextFieldContainerProps = HTMLAttributes<HTMLDivElement> &
  Readonly<Record<`data-${string}`, string | number | boolean | undefined>> & {
    readonly ref?: Ref<HTMLDivElement>;
    readonly startAdornment?: ReactNode;
    readonly endAdornment?: ReactNode;
  };
export interface TextFieldSlots {
  readonly root?: ElementType;
  readonly input?: ElementType;
  readonly htmlInput?: ElementType;
  readonly inputLabel?: ElementType;
  readonly formHelperText?: ElementType;
}
export interface TextFieldOwnerState extends Omit<TextFieldProps, 'slots' | 'slotProps'> {
  readonly variant: TextFieldVariant;
  readonly error: boolean;
  readonly fullWidth: boolean;
  readonly disabled: boolean;
  readonly required: boolean;
  readonly readOnly: boolean;
  readonly multiline: boolean;
  readonly rows: number;
}

/** MUI input-component props adapted to the owned MD3 input container and native control. */
export type TextFieldInputSlotProps = Omit<
  TextFieldContainerProps,
  'onChange' | 'onBlur' | 'onFocus' | 'onInput' | 'children' | 'dangerouslySetInnerHTML'
> &
  Pick<
    TextFieldInputProps,
    | 'id'
    | 'value'
    | 'defaultValue'
    | 'name'
    | 'type'
    | 'placeholder'
    | 'autoComplete'
    | 'autoFocus'
    | 'disabled'
    | 'required'
    | 'readOnly'
    | 'rows'
    | 'onChange'
    | 'onBlur'
    | 'onFocus'
    | 'onInput'
  > & {
    readonly inputProps?: TextFieldInputProps;
    readonly inputRef?: Ref<TextFieldControl>;
  };
export type TextFieldInputLabelSlotProps = SlotProps<'label'> & { readonly shrink?: boolean };
export type TextFieldHtmlInputSlotProps = Omit<TextFieldInputProps, 'children' | 'dangerouslySetInnerHTML'>;
export interface TextFieldSlotProps {
  readonly root?: SlotPropsValue<SlotProps<'div'>, TextFieldOwnerState>;
  readonly input?: SlotPropsValue<TextFieldInputSlotProps, TextFieldOwnerState>;
  readonly htmlInput?: SlotPropsValue<TextFieldHtmlInputSlotProps, TextFieldOwnerState>;
  readonly inputLabel?: SlotPropsValue<TextFieldInputLabelSlotProps, TextFieldOwnerState>;
  readonly formHelperText?: SlotPropsValue<SlotProps<'p'>, TextFieldOwnerState>;
}
export interface TextFieldProps {
  readonly inputRef?: Ref<TextFieldControl>;
  readonly variant?: TextFieldVariant;
  readonly label?: ReactNode;
  readonly helperText?: ReactNode;
  readonly error?: boolean;
  readonly fullWidth?: boolean;
  readonly disabled?: TextFieldInputProps['disabled'];
  readonly required?: TextFieldInputProps['required'];
  readonly readOnly?: TextFieldInputProps['readOnly'];
  readonly multiline?: boolean;
  readonly rows?: number;
  readonly value?: TextFieldInputProps['value'];
  readonly defaultValue?: TextFieldInputProps['defaultValue'];
  readonly onChange?: TextFieldInputProps['onChange'];
  readonly name?: TextFieldInputProps['name'];
  readonly form?: TextFieldInputProps['form'];
  readonly type?: TextFieldInputProps['type'];
  readonly autoComplete?: TextFieldInputProps['autoComplete'];
  readonly autoFocus?: TextFieldInputProps['autoFocus'];
  readonly placeholder?: TextFieldInputProps['placeholder'];
  readonly InputProps?: TextFieldContainerProps;
  readonly InputLabelProps?: { readonly shrink?: boolean };
  readonly inputProps?: TextFieldInputProps;
  readonly slots?: TextFieldSlots;
  readonly slotProps?: TextFieldSlotProps;
}
