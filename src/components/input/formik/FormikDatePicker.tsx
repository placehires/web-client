import { DatePicker, DatePickerProps } from "@material-ui/pickers";
import { useField } from "formik";
import { startCase } from "lodash";
import React, { useState } from "react";

interface FormikDatePickerProps
  extends Omit<DatePickerProps, "name" | "value" | "error" | "onChange"> {
  name: string;
}

const FormikDatePicker: React.FC<FormikDatePickerProps> = ({ name, ...dateFieldProps }) => {
  const [error, setError] = useState<string>();
  const [field, _, { setValue }] = useField({
    name,
    validate: (_) => error
  });

  return (
    <DatePicker
      name={name}
      label={startCase(name)}
      value={field.value}
      inputVariant="outlined"
      onChange={(date) => {
        setValue(date);
      }}
      {...dateFieldProps}
      onError={(err, val) => {
        if (err !== error) {
          setError(err as string);
          if (dateFieldProps.onError) dateFieldProps.onError(err, val);
        }
      }}
    />
  );
};

export default FormikDatePicker;
