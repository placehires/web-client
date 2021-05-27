import { Meta, Story } from "@storybook/react";
import React from "react";
import InfoHeader, { InfoHeaderProps } from "../../components/public/InfoHeader";

export default {
  title: "Public Components/InfoHeader",
  component: InfoHeader
} as Meta;

const Template: Story<InfoHeaderProps> = (args) => <InfoHeader {...args} />;

export const LeftHeader = Template.bind({});
LeftHeader.args = {
  header: "I'm on the left"
};

export const CenteredHeader = Template.bind({});
CenteredHeader.args = {
  center: true,
  header: "I'm in the middle"
};
