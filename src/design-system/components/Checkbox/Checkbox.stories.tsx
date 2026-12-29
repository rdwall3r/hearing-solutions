import type { Meta, StoryObj } from "@storybook/react-vite";
import { focusOn } from "../../stories/focus";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  args: {
    name: "adults",
    label: "I am 18 or older, and so is the person who will use the hearing aids.",
  },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const Optional: Story = { args: { optional: true } };
export const Error: Story = { args: { error: "Confirm that you are 18 or older." } };
export const Focus: Story = { play: focusOn("input") };
