import { Grid, TextField } from "@material-ui/core";
import { DatePicker } from "@material-ui/pickers";
import React, { ChangeEvent, Dispatch, SetStateAction } from "react";
import { Education } from "../../../generated/graphqlTypes";
import { handleInputChangeWithName } from "../../../utils/inputUtils";

export type EducationFormType = Omit<Education, "__typename" | "_id">;

type EducationFormProps = {
  education: EducationFormType;
  setEducation: Dispatch<SetStateAction<EducationFormType>>;
};

const EducationForm: React.FC<EducationFormProps> = ({ education, setEducation }) => {
  const { institution, degree, endYear, startYear, field, grade } = education;

  const handleInputChange = (e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    handleInputChangeWithName(e, education, setEducation);
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={12}>
        <TextField
          required
          name="institution"
          value={institution}
          onChange={handleInputChange}
          variant="outlined"
          fullWidth
          label="Institution"
        />
      </Grid>
      <Grid item xs={12} sm={12}>
        <TextField
          required
          name="degree"
          value={degree}
          onChange={handleInputChange}
          variant="outlined"
          fullWidth
          label="Degree"
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <DatePicker
          required
          fullWidth
          views={["year"]}
          label="Start Year"
          inputVariant="outlined"
          value={new Date(startYear, 6)}
          onChange={(date) => setEducation({ ...education, startYear: date.getFullYear() })}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <DatePicker
          required
          fullWidth
          views={["year"]}
          label="End Year"
          inputVariant="outlined"
          value={new Date(endYear, 6)}
          onChange={(date) => setEducation({ ...education, endYear: date.getFullYear() })}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          required
          name="field"
          value={field}
          onChange={handleInputChange}
          variant="outlined"
          fullWidth
          label="Field"
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          name="grade"
          value={grade}
          onChange={handleInputChange}
          variant="outlined"
          fullWidth
          label="Grade"
        />
      </Grid>
    </Grid>
  );
};

export default EducationForm;
