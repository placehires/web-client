import { Typography } from "@material-ui/core";
import { Meta, Story } from "@storybook/react";
import React from "react";
import InfoSection, { InfoSectionProps } from "../../components/public/InfoSection";

export default {
  title: "Public Components/InfoSection",
  component: InfoSection
} as Meta;

const Template: Story<InfoSectionProps> = (args) => <InfoSection {...args} />;

export const WithTextContent = Template.bind({});
WithTextContent.args = {
  header: "I have text",
  content: "Weeeeee \n I'm freeeee"
};

export const CenteredHeader = Template.bind({});
CenteredHeader.args = {
  header: "I can have any children components",
  children: (
    <>
      <Typography variant="h1">I'm a big text component</Typography>
    </>
  )
};

export const WithBackground = Template.bind({});
WithBackground.args = {
  header: "With background",
  backgroundColor: "#F0F0EF",
  content: "I can have a gray background that spans full width of screen"
};
