import { Box, TextField, Typography } from "@material-ui/core";
import { Autocomplete } from "@material-ui/lab";
import { AutocompleteProps } from "@material-ui/lab/Autocomplete/Autocomplete";
import { useField } from "formik";
import { startCase } from "lodash";
import React, { useState } from "react";

export interface FormikAutoCompleteTextFieldProps<
  Option,
  Multiple extends boolean | undefined,
  DisableClearable extends boolean | undefined,
  FreeSolo extends boolean | undefined
> extends Omit<
    AutocompleteProps<Option, Multiple, DisableClearable, FreeSolo>,
    "name" | "renderInput" | "value" | "onChange"
  > {
  /** This will control value */
  name?: string;
  /** This will control inputValue */
  inputName?: string;
  /** By default it will be start case of name or inputName */
  label?: string;
  required?: boolean;
  /**
   * Used to determine illustration for given option (none by default).
   */
  getOptionImage?: (option: Option) => React.ReactNode;
  defaultOptionImage?: React.ReactNode;
}

const FormikAutocompleteTextField = <
  T,
  Multiple extends boolean | undefined = undefined,
  DisableClearable extends boolean | undefined = undefined,
  FreeSolo extends boolean | undefined = undefined
>({
  name,
  inputName,
  label,
  required,
  getOptionImage,
  defaultOptionImage,
  getOptionLabel = (option) => (option as unknown as string) || "",
  ...autocompleteProps
}: FormikAutoCompleteTextFieldProps<T, Multiple, DisableClearable, FreeSolo>) => {
  // Custom state to track value if "name" is not passed in
  const [customValue, setCustomValue] = useState(null);
  const [{ value: formikValue }, meta, { setValue: setFormikValue }] = useField(
    name || "placeholder"
  );
  const [{ value: inputValue }, inputMeta, { setValue: setInputValue }] = useField(
    inputName || "placeholder"
  );
  const [value, setValue] = name ? [formikValue, setFormikValue] : [customValue, setCustomValue];
  const [optionSelected, setOptionSelected] = useState(!!value);

  const error = (inputName && inputMeta.error) || (name && meta.error);
  const touched = (inputName && inputMeta.touched) || (name && meta.touched);

  return (
    <Autocomplete
      {...autocompleteProps}
      {...(inputName && {
        inputValue: inputValue
      })}
      getOptionLabel={getOptionLabel}
      value={value}
      onChange={(_, v) => setValue(v)}
      onInputChange={(_, v, reason) => {
        const emptyReset = reason === "reset" && !v;
        if (inputName && !emptyReset) setInputValue(v);
        setOptionSelected(reason === "reset" && !!v);
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          name={inputName || name}
          label={label || startCase(name || inputName)}
          variant="outlined"
          error={touched && !!error}
          helperText={touched && (error || "")}
          required={!autocompleteProps.multiple ? required : required && !value?.length}
          {...(!autocompleteProps.multiple &&
            getOptionImage &&
            defaultOptionImage && {
              InputProps: {
                ...params.InputProps,
                startAdornment: (
                  <Box display="flex" alignItems="center" mr={1}>
                    {!value || (autocompleteProps.freeSolo && !optionSelected)
                      ? defaultOptionImage
                      : getOptionImage(value)}
                  </Box>
                )
              }
            })}
        />
      )}
      {...(getOptionImage && {
        renderOption: (option: T) => {
          return (
            <Box display="flex" alignItems="center">
              <Box display="flex" alignItems="center" mr={2}>
                {getOptionImage(option)}
              </Box>
              <Typography variant="body2" color="textSecondary">
                {getOptionLabel(option)}
              </Typography>
            </Box>
          );
        }
      })}
    />
  );
};

export default FormikAutocompleteTextField;
