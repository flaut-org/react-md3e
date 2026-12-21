import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { ButtonGroup, ButtonGroupButton } from '@flaut-travel/react-md3e';

const frame: Decorator = (Story) => (
  <main>
    <h1>ButtonGroup</h1>
    <Story />
  </main>
);
const meta = {
  title: 'Components/ButtonGroup',
  component: ButtonGroup,
  tags: ['autodocs'],
  decorators: [frame],
  args: {
    defaultValue: 'light',
    children: (
      <>
        <ButtonGroupButton value="light">Light</ButtonGroupButton>
        <ButtonGroupButton value="dark">Dark</ButtonGroupButton>
      </>
    ),
    slotProps: {
      root: {
        'aria-label': 'Appearance',
      },
    },
  },
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Alignment: Story = {
  args: {
    defaultValue: 'center',
    slotProps: { root: { 'aria-label': 'Alignment' } },
    children: (
      <>
        <ButtonGroupButton value="left">Left</ButtonGroupButton>
        <ButtonGroupButton value="center">Center</ButtonGroupButton>
        <ButtonGroupButton value="right">Right</ButtonGroupButton>
      </>
    ),
  },
};
export const Sizes: Story = {
  render: () => (
    <div className="story-row">
      {(['extraSmall', 'small', 'medium', 'large', 'extraLarge'] as const).map((size) => (
        <ButtonGroup
          key={size}
          size={size}
          defaultValue="light"
          slotProps={{ root: { 'aria-label': `Appearance ${size}` } }}
        >
          <ButtonGroupButton value="light">Light</ButtonGroupButton>
          <ButtonGroupButton value="dark">Dark</ButtonGroupButton>
        </ButtonGroup>
      ))}
    </div>
  ),
};
export const Standard: Story = { args: { variant: 'standard' } };
export const Multiple: Story = { args: { selectionMode: 'multiple', defaultValue: ['light'] } };
export const Disabled: Story = { args: { disabled: true } };
export const RightToLeft: Story = {
  args: {
    slotProps: {
      root: {
        'aria-label': 'Appearance',
        'dir': 'rtl',
      },
    },
  },
};
