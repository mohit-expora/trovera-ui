import type { Meta, StoryObj } from '@storybook/react';
import { Popover, PopoverContent, PopoverTrigger } from '../components/popover';
import { Button } from '../components/button';

const meta: Meta<typeof Popover> = {
  title: 'Components/Popover',
  component: Popover,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Popover>;

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild><Button variant="outline">Open Popover</Button></PopoverTrigger>
      <PopoverContent className="w-64">
        <p className="text-sm">Popover content goes here.</p>
      </PopoverContent>
    </Popover>
  ),
};
