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

export const WithExpandableArea = Template.bind({});
WithExpandableArea.args = {
  children: <div>I'm always visible ;)</div>,
  expandableArea: <div>I'm visible when expanded :D</div>
};


