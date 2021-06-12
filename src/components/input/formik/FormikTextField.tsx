import { TextFieldProps as MuiTextFieldProps } from "@material-ui/core/TextField";
import { Field } from "formik";
import { TextField } from "formik-material-ui";
import { startCase } from "lodash";
import React from "react";

interface FormikTextFieldProps
  extends Omit<MuiTextFieldProps, "name" | "value" | "error" | "onOrderChange"> {
  name: string;
}

const FormikTextField: React.FC<FormikTextFieldProps> = ({ name, ...textFieldProps }) => {
  return (
    <Field
      component={TextField}
      name={name}
      label={startCase(name)}
      variant="outlined"
      SelectProps={{
        native: true
      }}
      {...textFieldProps}
    />
  );
};

export default FormikTextField;
