import { TextField } from "@material-ui/core";
import { Autocomplete } from "@material-ui/lab";
import { AutocompleteProps } from "@material-ui/lab/Autocomplete/Autocomplete";
import { Field, FieldProps } from "formik";
import React from "react";

interface FormikAutoCompleteTextFieldProps<
  Option,
  Multiple extends boolean | undefined,
  DisableClearable extends boolean | undefined,
  FreeSolo extends boolean | undefined
> extends Omit<
    AutocompleteProps<Option, Multiple, DisableClearable, FreeSolo>,
    "name" | "renderInput" | "value" | "onChange"
  > {
  name: string;
  label: string;
  required?: boolean;
}

const FormikAutoCompleteTextField = <
  T,
  Multiple extends boolean | undefined = undefined,
  DisableClearable extends boolean | undefined = undefined,
  FreeSolo extends boolean | undefined = undefined
>({
  name,
  label,
  required,
  ...autocompleteProps
}: FormikAutoCompleteTextFieldProps<T, Multiple, DisableClearable, FreeSolo>) => {
  return (
    <Field name={name}>
      {({ field: { value }, form: { touched, errors, setFieldValue } }: FieldProps) => (
        <Autocomplete
          {...autocompleteProps}
          onChange={(event, value) => {
            setFieldValue(name, value);
          }}
          value={value}
          renderInput={(params) => (
            <TextField
              {...params}
              name={name}
              label={label}
              variant="outlined"
              error={touched["autocomplete"] && !!errors["autocomplete"]}
              helperText={touched["autocomplete"] && errors["autocomplete"]}
              required={!autocompleteProps.multiple ? required : required && !value?.length}
            />
          )}
        />
      )}
    </Field>
  );
};

export default FormikAutoCompleteTextField;
