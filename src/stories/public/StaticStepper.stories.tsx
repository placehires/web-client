import { Typography } from "@mui/material";
import { Meta, Story } from "@storybook/react";
import React from "react";
import StaticStepper, { StaticStepperProps } from "../../components/public/StaticStepper";
import { ReactComponent as Flow } from "../assets/flow.svg";
import { ReactComponent as Plugin } from "../assets/plugin.svg";
import { ReactComponent as Repo } from "../assets/repo.svg";

export default {
  title: "Public Components/StaticStepper",
  component: StaticStepper
} as Meta;

const Template: Story<StaticStepperProps> = (args) => <StaticStepper {...args} />;

const items = [
  <>
    <Flow />
    <Typography variant="h4">Questionnaire</Typography>
    <Typography>Students need</Typography>
  </>,
  <>
    <Plugin />
    <Typography variant="h4">Recruit</Typography>
    <Typography>What is going on</Typography>
  </>,
  <>
    <Repo />
    <Typography variant="h4">Bee</Typography>
    <Typography>I'm a bee</Typography>
  </>
];

export const Horizontal = Template.bind({});
Horizontal.args = {
  items,
  numberLabelSpace: 1,
  borderColor: "grey"
};

export const Vertical = Template.bind({});
Vertical.args = {
  items: ["Step 1", "Step 2", "Step 3"],
  borderColor: "purple",
  numberLabelSpace: 1,
  vertical: true
};

export const VerticalFullWidth = Template.bind({});
VerticalFullWidth.args = {
  items: ["Sooooo", "Muchhhh", "Spaceeee"],
  borderColor: "blue",
  numberLabelSpace: 1,
  vertical: true,
  verticalFullWidth: true
};

export const Responsive = Template.bind({});
Responsive.args = {
  items: ["I become vertical ", "when screen size", " is < 'sm'"],
  borderColor: "purple",
  numberLabelSpace: 2,
  responsiveBreakpointOrWidth: "sm"
};
