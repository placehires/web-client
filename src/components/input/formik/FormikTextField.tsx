import { TextFieldProps as MuiTextFieldProps } from "@material-ui/core/TextField";
import { Field } from "formik";
import { TextField } from "formik-material-ui";
import React from "react";

interface FormikTextFieldProps
  extends Omit<MuiTextFieldProps, "name" | "value" | "error" | "onChange"> {
  name: string;
}

const FormikTextField: React.FC<FormikTextFieldProps> = ({ name, ...textFieldProps }) => {
  return <Field component={TextField} name={name} {...textFieldProps} />;
};

export default FormikTextField;
