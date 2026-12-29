import type { Meta, StoryObj } from "@storybook/react-vite";
import { focusOn } from "../../stories/focus";
import { RadioGroup } from "./RadioGroup";

const meta = {
  title: "Components/RadioGroup",
  component: RadioGroup,
  args: {
    name: "contactMethod",
    legend: "How should Ryan get back to you?",
    options: [
      { value: "text", label: "Text message" },
      { value: "email", label: "Email" },
      { value: "phone", label: "Phone call" },
    ],
  },
} satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Inline: Story = { args: { inline: true } };
export const WithHint: Story = { args: { hint: "Pick whichever is easiest for you." } };
export const Selected: Story = { args: { defaultValue: "email" } };
export const Error: Story = { args: { error: "Choose how you'd like Ryan to get back to you." } };
export const Focus: Story = { play: focusOn("input") };
export const FocusError: Story = {
  args: { error: "Choose how you'd like Ryan to get back to you." },
  play: focusOn("input"),
};
export const Panels: Story = {
  args: {
    panels: true,
    name: "kind",
    legend: "What would you like to do?",
    defaultValue: "order",
    options: [
      {
        value: "order",
        label: "Place an order",
        description: "Choose products and get an invoice by email.",
      },
      {
        value: "question",
        label: "Ask a question",
        description: "About a product, a service, or anything else.",
      },
    ],
  },
};
