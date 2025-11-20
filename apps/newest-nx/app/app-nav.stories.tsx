import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppNav } from './app-nav';
import { expect } from 'storybook/test';

const meta = {
  component: AppNav,
  title: 'AppNav',
} satisfies Meta<typeof AppNav>;
export default meta;

type Story = StoryObj<typeof AppNav>;

export const Primary = {
  args: {},
} satisfies Story;

export const Heading = {
  args: {},
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/AppNav/gi)).toBeTruthy();
  },
} satisfies Story;
