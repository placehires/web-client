import { Meta, Story } from "@storybook/react";
import React from "react";

import BorderLinearProgress from "../../components/progress/BorderLinearProgress";

export default {
  title: "Components/Progress/BorderLinearProgress",
  component: BorderLinearProgress
} as Meta;

const Template: Story = (args) => <BorderLinearProgress {...args} />;

export const CustomHeightAndRadius = Template.bind({});
CustomHeightAndRadius.args = {
  height: 20,
  borderRadius: 10
};
