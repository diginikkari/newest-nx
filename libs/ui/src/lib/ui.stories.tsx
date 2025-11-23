import type { Meta, StoryObj } from '@storybook/react-vite';
import { NewestNxUi } from './ui';
import { expect } from 'storybook/test';

const meta = {
  component: NewestNxUi,
  title: 'NewestNxUi',
} satisfies Meta<typeof NewestNxUi>;
export default meta;

type Story = StoryObj<typeof NewestNxUi>;

export const Primary = {
  args: {},
} satisfies Story;

export const Heading = {
  args: {},
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/NewestNxUi/gi)).toBeTruthy();
  },
} satisfies Story;
