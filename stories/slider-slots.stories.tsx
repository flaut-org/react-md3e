import type { Meta, StoryObj } from '@storybook/react-vite';
import { SliderSlotsDemo } from './slider-slots/slider-slots-demo.component';

const meta = {
  title: 'Components/Slider Slots',
  component: SliderSlotsDemo,
} satisfies Meta<typeof SliderSlotsDemo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Composition: Story = {};
