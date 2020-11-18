import { Meta, Story } from "@storybook/react";
import React from "react";

import ItemOperationDialog, {
  ItemOperationDialogProps
} from "../components/dialog/ItemOperationDialog";

export default {
  title: "Components/ItemOperationDialog",
  component: ItemOperationDialog,
  parameters: { actions: { argTypesRegex: "^on.*" } }
} as Meta;

const Template: Story<ItemOperationDialogProps> = (args) => <ItemOperationDialog {...args} />;

export const Dialog = Template.bind({});
Dialog.args = {
  title: "An operations dialog",
  children: "Some form goes here",
  open: true
};
