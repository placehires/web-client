import { Grid, TextField } from "@material-ui/core";
import { DatePicker } from "@material-ui/pickers";
import { MaterialUiPickersDate } from "@material-ui/pickers/typings/date";
import React, { ChangeEvent, Dispatch, SetStateAction } from "react";

import { Experience } from "../../../generated/graphqlTypes";
import { handleInputChangeWithName } from "../../../utils/utils";

export type ExperiencesFormType = Omit<Experience, "__typename" | "id">;

type ExperiencesFormProps = {
  experience: ExperiencesFormType;
  setExperience: Dispatch<SetStateAction<ExperiencesFormType>>;
};

const ExperiencesForm: React.FC<ExperiencesFormProps> = ({ experience, setExperience }) => {
  const { companyName, description, startDate, endDate } = experience;

  const handleInputChange = (e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    handleInputChangeWithName(e, experience, setExperience);
  };

  const handleDateChange = (
    date: MaterialUiPickersDate,
    datePropertyName: keyof ExperiencesFormType
  ) => {
    setExperience((experience) => ({
      ...experience,
      [datePropertyName]: date.toDate()
    }));
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={12}>
        <TextField
          required
          name="companyName"
          value={companyName}
          onChange={handleInputChange}
          variant="outlined"
          fullWidth
          label="Company Name"
        />
      </Grid>
      <Grid item xs={12} sm={12}>
        <TextField
          required
          name="description"
          value={description}
          onChange={handleInputChange}
          variant="outlined"
          fullWidth
          label="Description"
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <DatePicker
          required
          views={["year", "month"]}
          label="Start Date"
          inputVariant="outlined"
          value={startDate}
          onChange={(date) => handleDateChange(date, "startDate")}
          fullWidth
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <DatePicker
          required
          views={["year", "month"]}
          label="End Date"
          inputVariant="outlined"
          minDate={startDate}
          value={endDate}
          onChange={(date) => handleDateChange(date, "endDate")}
          fullWidth
        />
      </Grid>
    </Grid>
  );
};

export default ExperiencesForm;
