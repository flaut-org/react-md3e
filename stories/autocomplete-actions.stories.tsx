import type { ComponentPropsWithRef } from 'react';
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Autocomplete } from '@flaut-travel/react-md3e/autocomplete';
import type { AutocompleteProps } from '@flaut-travel/react-md3e/autocomplete';
import { TextField } from '@flaut-travel/react-md3e/text-field';

const cities = ['London', 'Paris', 'Kyiv'];
const meta = {
  title: 'Components/Autocomplete actions',
  component: Autocomplete,
  args: { label: 'Destination', options: cities, defaultValue: 'London', variant: 'filled' },
} satisfies Meta<AutocompleteProps<string>>;

export default meta;
type Story = StoryObj<AutocompleteProps<string>>;

export const Filled: Story = {};
export const Outlined: Story = { args: { variant: 'outlined' } };
export const RightToLeftFilled: Story = { args: { slotProps: { root: { dir: 'rtl' } } } };
export const RightToLeftOutlined: Story = {
  args: { variant: 'outlined', slotProps: { root: { dir: 'rtl' } } },
};
export const RoundedFilled: Story = {
  args: {
    renderInput: (params) => (
      <TextField {...params} slotProps={{ ...params.slotProps, input: { style: { borderRadius: 28 } } }} />
    ),
  },
};
export const Multiple: Story = {
  render: () => (
    <Autocomplete multiple label="Destinations" options={cities} defaultValue={['London', 'Paris']} fullWidth />
  ),
};
export const LongValue: Story = {
  args: {
    label: 'Choose the destination for your next journey',
    options: ['Kuala Lumpur International Airport', 'London'],
    defaultValue: 'Kuala Lumpur International Airport',
    fullWidth: true,
  },
};

function ForwardedIndicator(props: ComponentPropsWithRef<'button'>) {
  return <button {...props} type="button" data-forwarded-indicator="" />;
}

function NativeSlotExample() {
  const [value, setValue] = useState<string | null>('London');
  const [counts, setCounts] = useState({ popup: 0, clear: 0, selection: 0, submit: 0 });

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setCounts((current) => ({ ...current, submit: current.submit + 1 }));
      }}
    >
      <Autocomplete
        label="Forwarded destination"
        options={cities}
        value={value}
        onChange={(_event, next) => {
          setValue(next);
          setCounts((current) => ({ ...current, selection: current.selection + 1 }));
        }}
        slots={{ clearIndicator: ForwardedIndicator, popupIndicator: ForwardedIndicator }}
        slotProps={{
          clearIndicator: {
            'data-testid': 'forwarded-clear',
            'onClick': () => setCounts((current) => ({ ...current, clear: current.clear + 1 })),
          },
          popupIndicator: {
            'data-testid': 'forwarded-popup',
            'onClick': () => setCounts((current) => ({ ...current, popup: current.popup + 1 })),
          },
        }}
      />
      <output data-testid="forwarded-counts">{JSON.stringify(counts)}</output>
      <output data-testid="forwarded-value">{value ?? 'none'}</output>
    </form>
  );
}

export const ForwardedNativeActions: Story = { render: () => <NativeSlotExample /> };
