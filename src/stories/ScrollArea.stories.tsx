import type { Meta, StoryObj } from '@storybook/react';
import { ScrollArea } from '../components/scroll-area';

const meta: Meta<typeof ScrollArea> = {
  title: 'Components/ScrollArea',
  component: ScrollArea,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof ScrollArea>;

export const Default: Story = {
  render: () => (
    <ScrollArea className="h-48 w-64 rounded border p-3">
      {Array.from({ length: 20 }, (_, i) => (
        <p key={i} className="text-sm py-1">Item {i + 1}</p>
      ))}
    </ScrollArea>
  ),
};
