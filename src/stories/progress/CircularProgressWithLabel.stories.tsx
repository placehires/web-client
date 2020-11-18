import { Meta, Story } from "@storybook/react";
import React from "react";

import CircularProgressWithLabel, {
  CircularProgressWithLabelProps
} from "../../components/progress/CircularProgressWithLabel";

export default {
  title: "Components/Progress/CircularProgressWithLabel",
  component: CircularProgressWithLabel
} as Meta;

const Template: Story<CircularProgressWithLabelProps> = (args) => (
  <CircularProgressWithLabel {...args} />
);

export const WithLabelAndDefaultBackgroundColor = Template.bind({});
WithLabelAndDefaultBackgroundColor.args = {
  value: 40,
  backgroundColor: "default"
};
