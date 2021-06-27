import { Meta, Story } from "@storybook/react";
import React from "react";
import GenericStepper, {StepperProps} from "../components/Stepper";
import { Typography } from "@material-ui/core";

export default {
  title: "Components/Stepper",
  component: GenericStepper
} as Meta

const Template: Story<StepperProps> = (args) => <GenericStepper {...args} />;

const SampleSteps : React.ReactNode[] = [
  <div>
    <Typography variant="h4" align="center">
      <strong>First Step</strong>
    </Typography>
  </div>,
  <div>
    <Typography variant="h4" align="center">
      <strong>Second Step</strong>
    </Typography>
  </div>,
  <div>
    <Typography variant="h4" align="center">
      <strong>Third Step</strong>
    </Typography>
  </div>

];

export const Stepper = Template.bind({});
Stepper.args = {
  children: SampleSteps,
  title: "Sample Stepper",
  steps: [
    "Sample Step 1",
    "Sample Step 2",
    "Sample Step 3"
  ]
}