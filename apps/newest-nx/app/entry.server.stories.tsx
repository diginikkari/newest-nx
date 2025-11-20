import type { Meta, StoryObj } from '@storybook/react-vite';
import { handleRequest } from './entry.server';
import { expect } from 'storybook/test';

const meta = {
  component: handleRequest,
  title: 'handleRequest',
} satisfies Meta<typeof handleRequest>;
export default meta;

type Story = StoryObj<typeof handleRequest>;

export const Primary = {
  args: {},
} satisfies Story;

export const Heading = {
  args: {},
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/handleRequest/gi)).toBeTruthy();
  },
} satisfies Story;
