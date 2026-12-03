import { useRef, useState } from 'react';
import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Autocomplete } from '@flaut-travel/react-md3e/autocomplete';
import type { AutocompleteProps } from '@flaut-travel/react-md3e/autocomplete';
import { TextField } from '@flaut-travel/react-md3e/text-field';
import { Button } from '@flaut-travel/react-md3e/button';

const cities = ['Paris', 'Rome', 'Kyiv'];

function Root(props: ComponentPropsWithRef<'div'>) {
  return <section {...props} data-slot-root="" />;
}

function Listbox(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-slot-listbox="" />;
}

function Paper(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-slot-paper="" />;
}

function Popper(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-slot-popper="" />;
}

function Indicator(props: ComponentPropsWithRef<'button'>) {
  return <button {...props} type="button" data-slot-indicator="" />;
}

function Status(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-slot-status="" />;
}

interface CustomChipProps extends Omit<ComponentPropsWithRef<'div'>, 'onDelete'> {
  readonly kind: 'input';
  readonly label: ReactNode;
  readonly disabled?: boolean;
  readonly readOnly?: boolean;
  readonly removable?: boolean;
  readonly deleteLabel?: string;
  readonly onDelete?: ComponentPropsWithRef<'button'>['onClick'];
  readonly slots?: { readonly deleteButton?: ElementType };
}

function CustomChip({
  kind,
  label,
  disabled,
  readOnly,
  removable,
  deleteLabel,
  onDelete,
  slots,
  ...props
}: CustomChipProps) {
  const Remove = slots?.deleteButton ?? 'button';

  return (
    <div {...props} data-slot-chip="" data-chip-kind={kind} data-chip-read-only={readOnly}>
      <span>{label}</span>
      {removable && !readOnly && (
        <Remove type="button" disabled={disabled} aria-label={deleteLabel} onClick={onDelete}>
          ×
        </Remove>
      )}
    </div>
  );
}

function CompositionDemo() {
  const [value, setValue] = useState<string | null>('Paris');
  const [mounted, setMounted] = useState(true);
  const [counts, setCounts] = useState({ popup: 0, clear: 0 });
  const [refs, setRefs] = useState('unchecked');
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const htmlInputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLButtonElement>(null);
  const clearRef = useRef<HTMLButtonElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const popperRef = useRef<HTMLDivElement>(null);
  const listboxRef = useRef<HTMLDivElement>(null);

  return (
    <div>
      <button type="button" onClick={() => setMounted(!mounted)}>
        Toggle autocomplete
      </button>
      <button
        type="button"
        onClick={() => {
          const control = inputRef.current;
          const connected = Boolean(
            control &&
            rootRef.current?.contains(control) &&
            containerRef.current?.contains(control) &&
            control === htmlInputRef.current &&
            popupRef.current?.isConnected,
          );
          const detached = [
            rootRef,
            inputRef,
            htmlInputRef,
            containerRef,
            popupRef,
            clearRef,
            paperRef,
            popperRef,
            listboxRef,
          ].every((entry) => entry.current === null);
          let next = 'mismatch';

          if (connected) {
            next = 'connected';
          } else if (detached) {
            next = 'detached';
          }

          setRefs(next);
        }}
      >
        Read autocomplete refs
      </button>
      <p data-testid="autocomplete-slot-value">{value ?? 'none'}</p>
      <p data-testid="autocomplete-slot-counts">{JSON.stringify(counts)}</p>
      <p data-testid="autocomplete-slot-refs">{refs}</p>
      {mounted && (
        <Autocomplete
          options={cities}
          label="Slotted destination"
          helperText="Associated destination helper"
          value={value}
          onChange={(_event, next) => setValue(next)}
          inputRef={inputRef}
          slots={{
            root: Root,
            listbox: Listbox,
            paper: Paper,
            popper: Popper,
            clearIndicator: Indicator,
            popupIndicator: Indicator,
          }}
          slotProps={{
            root: (state) => ({
              'ref': rootRef,
              'id': 'autocomplete-slot-root',
              'className': 'custom-autocomplete-root',
              'style': { width: 320 },
              'data-owner-value': state.value ?? 'none',
              'data-owner-open': state.open,
              'data-md3-autocomplete': 'must-stay-owned',
            }),
            listbox: {
              ref: listboxRef,
              className: 'custom-autocomplete-listbox',
              id: 'must-not-break-controls',
              role: 'menu',
            },
            paper: { ref: paperRef, className: 'custom-autocomplete-paper' },
            popper: { ref: popperRef, className: 'custom-autocomplete-popper' },
            clearIndicator: {
              'ref': clearRef,
              'data-testid': 'autocomplete-slot-clear',
              'onClick': () => setCounts((current) => ({ ...current, clear: current.clear + 1 })),
            },
            popupIndicator: {
              'ref': popupRef,
              'aria-controls': 'must-not-break-controls',
              'aria-expanded': false,
              'data-testid': 'autocomplete-slot-popup',
              'onClick': () => setCounts((current) => ({ ...current, popup: current.popup + 1 })),
            },
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              InputProps={{ ...params.InputProps, startAdornment: '→' }}
              slots={{ ...params.slots, root: 'div' }}
              slotProps={{
                ...params.slotProps,
                input: { ref: containerRef },
                htmlInput: { ...params.slotProps.htmlInput, id: 'autocomplete-slot-input', ref: htmlInputRef },
                inputLabel: { id: 'autocomplete-slot-label' },
                formHelperText: { id: 'autocomplete-slot-helper' },
              }}
            />
          )}
        />
      )}
    </div>
  );
}

function MultipleDemo() {
  const [values, setValues] = useState<string[]>(['Paris', 'Rome']);
  const [deletes, setDeletes] = useState(0);

  return (
    <>
      <Autocomplete
        multiple
        options={cities}
        label="Slotted cities"
        value={values}
        onChange={(_event, next) => setValues(next)}
        slots={{ chip: CustomChip }}
        slotProps={{
          root: { dir: 'rtl' },
          chip: (state) => ({
            'className': 'custom-selected-chip',
            'style': { display: 'inline-flex', gap: 8, alignItems: 'center' },
            'data-owner-count': state.value.length,
            'onDelete': () => setDeletes((current) => current + 1),
          }),
        }}
      />
      <p data-testid="autocomplete-slot-values">{values.join(',')}</p>
      <p data-testid="autocomplete-slot-deletes">{deletes}</p>
    </>
  );
}

const meta = {
  title: 'Components/Autocomplete slots',
  component: Autocomplete,
  args: { label: 'Destination', options: cities },
  parameters: { layout: 'padded' },
} satisfies Meta<AutocompleteProps<string>>;

export default meta;

type Story = StoryObj<AutocompleteProps<string>>;

export const Composition: Story = { render: () => <CompositionDemo /> };
export const Multiple: Story = { render: () => <MultipleDemo /> };
export const Empty: Story = {
  args: {
    options: [],
    slots: { status: Status },
    slotProps: { status: { 'data-testid': 'autocomplete-slot-status' } },
  },
};
export const LibraryIndicator: Story = {
  args: { slots: { popupIndicator: Button }, slotProps: { popupIndicator: { 'data-testid': 'library-indicator' } } },
};
export const NativeChip: Story = {
  render: () => (
    <Autocomplete
      multiple
      options={cities}
      label="Decorated cities"
      defaultValue={['Paris']}
      slotProps={{ chip: { 'className': 'decorated-chip', 'data-testid': 'decorated-chip', 'shape': 'expressive' } }}
    />
  ),
};
