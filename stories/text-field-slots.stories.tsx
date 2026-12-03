import { useRef, useState } from 'react';
import type { ComponentPropsWithRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from '@flaut-travel/react-md3e/text-field';
import type { TextFieldControl } from '@flaut-travel/react-md3e/text-field';

function FieldRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-slot-root="" />;
}

function InputContainer(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-slot-container="" />;
}

function InputLabel({ htmlFor, ...props }: ComponentPropsWithRef<'label'>) {
  return <label {...props} htmlFor={htmlFor} data-slot-label="" />;
}

function HelperText(props: ComponentPropsWithRef<'p'>) {
  return <p {...props} data-slot-helper="" />;
}

function HtmlInput(props: ComponentPropsWithRef<'input'>) {
  return <input {...props} data-slot-control="" />;
}

function SlotComposition() {
  const [value, setValue] = useState('');
  const [counts, setCounts] = useState({ own: 0, input: 0, native: 0 });
  const [refs, setRefs] = useState('unchecked');
  const [mounted, setMounted] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const legacyContainerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<TextFieldControl>(null);
  const legacyNativeRef = useRef<TextFieldControl>(null);
  const slotInputRef = useRef<TextFieldControl>(null);
  const nativeRef = useRef<TextFieldControl>(null);
  const legacyProps = {
    InputProps: { ref: legacyContainerRef, className: 'legacy-container', startAdornment: '→' },
    inputProps: { className: 'legacy-control', ref: legacyNativeRef },
  };

  return (
    <div>
      <button type="button" onClick={() => setMounted(!mounted)}>
        Toggle field
      </button>
      <button
        type="button"
        onClick={() => {
          const control = inputRef.current;
          const connected = Boolean(
            control &&
            rootRef.current?.contains(control) &&
            containerRef.current === legacyContainerRef.current &&
            containerRef.current?.contains(control) &&
            legacyNativeRef.current === control &&
            slotInputRef.current === control &&
            nativeRef.current === control,
          );

          const detached = [
            rootRef,
            legacyContainerRef,
            containerRef,
            inputRef,
            legacyNativeRef,
            slotInputRef,
            nativeRef,
          ].every((entry) => entry.current === null);

          let refStatus = 'mismatch';

          if (connected) {
            refStatus = 'same control and container';
          } else if (detached) {
            refStatus = 'detached';
          }

          setRefs(refStatus);
        }}
      >
        Read refs
      </button>
      <p data-testid="text-field-slot-refs">{refs}</p>
      <p data-testid="text-field-slot-counts">{JSON.stringify(counts)}</p>
      {mounted && (
        <TextField
          {...legacyProps}
          label="Slotted traveler"
          helperText="Associated helper"
          value={value}
          onChange={(event) => {
            setValue(event.currentTarget.value);
            setCounts((current) => ({ ...current, own: current.own + 1 }));
          }}
          inputRef={inputRef}
          slots={{
            root: FieldRoot,
            input: InputContainer,
            htmlInput: HtmlInput,
            inputLabel: InputLabel,
            formHelperText: HelperText,
          }}
          slotProps={{
            root: (state) => ({
              'ref': rootRef,
              'className': 'slotted-root',
              'data-testid': 'text-field-slot-root',
              'data-owner-variant': state.variant,
            }),
            input: {
              ref: containerRef,
              className: 'slotted-container',
              inputRef: slotInputRef,
              endAdornment: '✓',
              onChange: () => setCounts((current) => ({ ...current, input: current.input + 1 })),
              inputProps: { maxLength: 40 },
            },
            htmlInput: (state) => ({
              'ref': nativeRef,
              'id': 'slotted-traveler',
              'className': 'slotted-control',
              'maxLength': 20,
              'data-owner-disabled': state.disabled,
              'onChange': () => setCounts((current) => ({ ...current, native: current.native + 1 })),
            }),
            inputLabel: { 'id': 'slotted-label', 'className': 'slotted-label', 'data-testid': 'text-field-slot-label' },
            formHelperText: { 'id': 'slotted-helper', 'data-testid': 'text-field-slot-helper' },
          }}
        />
      )}
    </div>
  );
}

const meta = {
  title: 'Components/TextField slots',
  component: TextField,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof TextField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Composition: Story = { render: () => <SlotComposition /> };
export const Multiline: Story = {
  args: {
    label: 'Slotted notes',
    helperText: 'Native textarea',
    multiline: true,
    rows: 4,
    slots: { root: 'section', inputLabel: InputLabel, formHelperText: HelperText },
    slotProps: { root: { dir: 'rtl' }, htmlInput: { id: 'slotted-notes', maxLength: 40 } },
  },
};
