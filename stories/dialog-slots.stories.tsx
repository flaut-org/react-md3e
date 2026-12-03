import type { Meta, StoryObj } from '@storybook/react-vite';
import { DialogSlotsExample } from './dialog-slots/dialog-slots-example/dialog-slots-example.component';

const meta = {
  title: 'Components/Dialog slots',
  component: DialogSlotsExample,
  args: { rightToLeft: false },
} satisfies Meta<typeof DialogSlotsExample>;

export default meta;
type Story = StoryObj<typeof meta>;
export const ForwardingParts: Story = {};
export const RightToLeft: Story = { args: { rightToLeft: true } };
