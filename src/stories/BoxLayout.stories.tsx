import { Meta, Story } from "@storybook/react";
import React from "react";

import BoxLayout, { BoxLayoutProps } from "../components/BoxLayout";

export default {
  title: "Components/BoxLayout",
  component: BoxLayout
} as Meta;

const Template: Story<BoxLayoutProps> = (args) => <BoxLayout {...args} />;

export const Box = Template.bind({});
Box.args = {
  children: "Hello there",
  minHeight: 20
};
