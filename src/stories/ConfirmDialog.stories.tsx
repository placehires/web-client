import { Meta, Story } from "@storybook/react";
import React from "react";
import ConfirmDialog, { ConfirmDialogProps } from "../components/dialog/ConfirmDialog";

export default {
  title: "Components/ConfirmDialog",
  component: ConfirmDialog
} as Meta;

const Template: Story<ConfirmDialogProps> = (args) => <ConfirmDialog {...args} />;

export const DeleteConfirm = Template.bind({});
DeleteConfirm.args = {
  title: "Delete something",
  text: "Are you sure you want to delete this?",
  open: true,
  confirmText: "Delete",
  confirmAction: () => {
    console.log("Action confirmed!");
  }
};
