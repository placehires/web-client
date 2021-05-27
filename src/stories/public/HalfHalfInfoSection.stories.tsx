import { Meta, Story } from "@storybook/react";
import React from "react";
import HalfHalfInfoSection, {
  HalfHalfInfoSectionProps
} from "../../components/public/HalfHalfInfoSection";

export default {
  title: "Public Components/HalfHalfInfoSection",
  component: HalfHalfInfoSection
} as Meta;

const Template: Story<HalfHalfInfoSectionProps> = (args) => <HalfHalfInfoSection {...args} />;

export const LeftSideInfo = Template.bind({});
LeftSideInfo.args = {
  header: "I'm on the left",
  content: "ABUBU \n AHIHI",
  children: <p>Waaaa</p>
};

export const RightSideInfo = Template.bind({});
RightSideInfo.args = {
  infoSide: "right",
  header: "I'm in the middle",
  content: "ABUBU",
  children: <p>Waaaa</p>
};
