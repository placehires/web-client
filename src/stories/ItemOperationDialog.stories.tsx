import { Button } from "@material-ui/core";
import { Meta, Story } from "@storybook/react";
import React from "react";
import ItemOperationDialog, {
  ItemOperationDialogProps
} from "../components/dialog/ItemOperationDialog";
import { useModalState } from "../hooks/dialogHooks";

export default {
  title: "Components/ItemOperationDialog",
  component: ItemOperationDialog
} as Meta;

const Template: Story<ItemOperationDialogProps> = (args) => {
  const [open, handleOpen, handleClose] = useModalState(true);

  return (
    <>
      <Button variant="outlined" onClick={handleOpen}>
        Open Dialog
      </Button>
      <ItemOperationDialog {...args} onClose={handleClose} open={open} />
    </>
  );
};

export const Dialog = Template.bind({});
Dialog.args = {
  title: "An operations dialog",
  children: "Some form goes here"
};
