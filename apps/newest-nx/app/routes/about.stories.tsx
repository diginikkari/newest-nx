import type { Meta, StoryObj } from '@storybook/react-vite';
import { AboutComponent } from './about';
import { expect } from 'storybook/test';

const meta = {
  component: AboutComponent,
  title: 'AboutComponent',
} satisfies Meta<typeof AboutComponent>;
export default meta;

type Story = StoryObj<typeof AboutComponent>;

export const Primary = {
  args: {},
} satisfies Story;

export const Heading = {
  args: {},
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/AboutComponent/gi)).toBeTruthy();
  },
} satisfies Story;
