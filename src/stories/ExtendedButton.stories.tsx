import { Meta, Story } from "@storybook/react";
import React from "react";

import ExtendedButton from "../components/ExtendedButton";

export default {
  title: "Components/ExtendedButton",
  component: ExtendedButton,
  argTypes: {
    backgroundColor: { control: "color" }
  }
} as Meta;

const Template: Story = (args) => <ExtendedButton {...args} />;

export const BackgroundColor = Template.bind({});
BackgroundColor.args = {
  children: "Custom background color weeee",
  variant: "contained",
  backgroundColor: "#228B22"
};

export const Loading = Template.bind({});
Loading.args = {
  children: "Loading Button",
  color: "primary",
  loading: true,
  loaderSize: 26,
  variant: "contained"
};

export const LoadingWithBackgroundColor = Template.bind({});
LoadingWithBackgroundColor.args = {
  children: "Loading weeeee",
  variant: "contained",
  loading: true,
  backgroundColor: "#228B22"
};

export const Hidden = Template.bind({});
Hidden.args = {
  hidden: true,
  children: "Can't see me"
};
