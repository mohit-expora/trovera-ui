import type { Meta, StoryObj } from '@storybook/react';
import { Label } from '../components/label';
import { Input } from '../components/input';

const meta: Meta<typeof Label> = {
  title: 'Components/Label',
  component: Label,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Label>;

export const Default: Story = { args: { children: 'Email address' } };
export const WithInput: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5 w-64">
      <Label htmlFor="email">Email address</Label>
      <Input id="email" placeholder="you@example.com" />
    </div>
  ),
};
