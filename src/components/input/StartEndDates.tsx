import { FormikDatePicker } from "@matchii-dev/react-component-library";
import { Grid } from "@material-ui/core";
import { DatePickerView } from "@material-ui/pickers/DatePicker/DatePicker";
import { useField } from "formik";
import React from "react";

export type StartEndDatesProps = {
  views?: DatePickerView[]; // Defaults to ["year", "month"],
  endDateProps?: {
    label?: string;
    noMaxDate?: boolean;
  };
};

const StartEndDates: React.FC<StartEndDatesProps> = ({
  views = ["year", "month"],
  endDateProps = {}
}) => {
  const [startDateField] = useField("startDate");
  const [endDateField] = useField("endDate");
  const { noMaxDate, ...endPickerProps } = endDateProps;

  return (
    <>
      <Grid item xs={12} sm={6}>
        <FormikDatePicker
          required
          views={views}
          fullWidth
          name="startDate"
          maxDate={new Date()}
          maxDateMessage="Start date can't be past today's date"
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <FormikDatePicker
          required={!!endDateField.value}
          disabled={!endDateField.value}
          views={views}
          name="endDate"
          minDate={startDateField.value}
          maxDate={noMaxDate ? undefined : new Date()}
          minDateMessage="End date can't be before start date"
          maxDateMessage="End date can't be past today's date"
          fullWidth
          {...endPickerProps}
        />
      </Grid>
    </>
  );
};

export default StartEndDates;
