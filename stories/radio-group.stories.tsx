import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Radio, RadioGroup } from '@flaut-travel/react-md3e';

const meta = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  args: {
    defaultValue: 'economy',
    name: 'cabin',
    slotProps: {
      root: {
        'aria-label': 'Cabin',
      },
    },
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  render: (args) => (
    <RadioGroup {...args}>
      <label>
        <Radio value="economy" /> Economy
      </label>
      <label>
        <Radio value="business" /> Business
      </label>
      <label>
        <Radio value="first" disabled /> First class
      </label>
    </RadioGroup>
  ),
};
export const Horizontal: Story = { ...Playground, args: { row: true } };
export const RightToLeft: Story = {
  ...Playground,
  args: {
    row: true,
    slotProps: {
      root: {
        dir: 'rtl',
      },
    },
  },
};
export const ReadOnly: Story = { ...Playground, args: { readOnly: true } };
export const Disabled: Story = { ...Playground, args: { disabled: true } };

function ControlledExample() {
  const [value, setValue] = useState('economy');

  return (
    <>
      <RadioGroup
        value={value}
        onChange={(_event, next) => setValue(next)}
        slotProps={{
          root: {
            'aria-label': 'Cabin',
          },
        }}
      >
        <label>
          <Radio value="economy" /> Economy
        </label>
        <label>
          <Radio value="business" /> Business
        </label>
      </RadioGroup>
      <p>Selected: {value}</p>
    </>
  );
}

export const Controlled: Story = { render: () => <ControlledExample /> };
