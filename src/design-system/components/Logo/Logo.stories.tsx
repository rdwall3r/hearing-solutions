import type { Meta, StoryObj } from '@storybook/react-vite';
import { Logo } from './Logo';

const meta = {
  title: 'Components/Logo',
  component: Logo,
  decorators: [
    (Story, { args }) => (
      <div style={{ width: args.small ? '3rem' : '20rem' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Logo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Large: Story = {};
export const Small: Story = { args: { small: true } };
