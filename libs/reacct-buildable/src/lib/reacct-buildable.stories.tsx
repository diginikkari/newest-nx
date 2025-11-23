import type { Meta, StoryObj } from '@storybook/react-vite';
import { NewestNxReacctBuildable } from './reacct-buildable';
import { expect } from 'storybook/test';

const meta = {
  component: NewestNxReacctBuildable,
  title: 'NewestNxReacctBuildable',
} satisfies Meta<typeof NewestNxReacctBuildable>;
export default meta;

type Story = StoryObj<typeof NewestNxReacctBuildable>;

export const Primary = {
  args: {},
} satisfies Story;

export const Heading = {
  args: {},
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/NewestNxReacctBuildable/gi)).toBeTruthy();
  },
} satisfies Story;
