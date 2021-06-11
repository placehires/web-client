import { Button } from "@material-ui/core";
import { action } from "@storybook/addon-actions";
import { Meta, Story } from "@storybook/react";
import React from "react";
import FormikDialog, { FormikDialogProps } from "../components/dialog/FormikDialog";
import FormikTextField from "../components/input/formik/FormikTextField";
import { useModalState } from "../hooks/dialogHooks";

export default {
  title: "Components/FormikDialog",
  component: FormikDialog
} as Meta;

const Template: Story<FormikDialogProps<unknown>> = (args) => {
  const [open, handleOpen, handleClose] = useModalState(true);

  return (
    <>
      <Button variant="outlined" onClick={handleOpen}>
        Open Dialog
      </Button>
      <FormikDialog {...args} onClose={handleClose} open={open} />
    </>
  );
};
export const FormDialog = Template.bind({});
FormDialog.args = {
  title: "Same as ItemOperationsDialog but used with formik form",
  formikConfig: {
    initialValues: {
      name: ""
    },
    onSaveSubmit: action("Submitting"),
    onDeleteSubmit: action("Deleting")
  },
  children: (
    <>
      I am a form that logs values on save
      <FormikTextField name="name" fullWidth variant="outlined" />
    </>
  )
};
