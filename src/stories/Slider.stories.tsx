import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from '../components/slider';

const meta: Meta<typeof Slider> = {
  title: 'Components/Slider',
  component: Slider,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Slider>;

export const Default: Story = { render: () => <Slider defaultValue={[50]} min={0} max={100} className="w-64" /> };
export const Range: Story = { render: () => <Slider defaultValue={[25, 75]} min={0} max={100} className="w-64" /> };
