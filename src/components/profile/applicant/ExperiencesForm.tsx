import { Avatar, Checkbox, FormControlLabel, Grid } from "@material-ui/core";
import { useField } from "formik";
import React from "react";
import { EMPLOYMENT_TYPE_OPTIONS, getCompanyAvatarURL } from "../../../constants/general";
import { useAutocompleteCompaniesQuery } from "../../../generated/graphqlHooks";
import { Position } from "../../../generated/graphqlTypes";
import { selectOptionsToOptionNodes } from "../../../utils/reactUtils";
import FormikAutocompleteTextField from "../../input/formik/FormikAutocompleteTextField";
import FormikDatePicker from "../../input/formik/FormikDatePicker";
import FormikTextField from "../../input/formik/FormikTextField";

export type ExperiencesFormProps = {
  positions: Position[];
  loadingPositions: boolean;
};

const ExperiencesForm: React.FC<ExperiencesFormProps> = ({ positions, loadingPositions }) => {
  const [startDateField] = useField("startDate");
  const [endDateField, _, { setValue }] = useField("endDate");
  const { data, loading } = useAutocompleteCompaniesQuery();

  // TODO: Company name from existing companies
  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <FormikAutocompleteTextField
          required
          freeSolo
          fullWidth
          disableClearable
          inputName="position"
          loading={loadingPositions}
          options={(positions || []).map((opt) => opt.name)}
        />
      </Grid>
      <Grid item xs={12}>
        <FormikTextField required select fullWidth name="employmentType">
          {selectOptionsToOptionNodes(EMPLOYMENT_TYPE_OPTIONS)}
        </FormikTextField>
      </Grid>
      <Grid item xs={12}>
        <FormikAutocompleteTextField
          required
          name="company"
          inputName="companyName"
          loading={loading}
          options={data?.companies || []}
          getOptionLabel={(c) => c.name}
          freeSolo
          getOptionImage={(c) => <Avatar variant="square" src={getCompanyAvatarURL(c.avatarURL)} />}
          defaultOptionImage={<Avatar variant="square" src={getCompanyAvatarURL()} />}
        />
      </Grid>
      <Grid item xs={12}>
        <FormikTextField name="description" fullWidth multiline rows={5} />
      </Grid>
      <Grid item xs={12}>
        <FormControlLabel
          control={
            <Checkbox
              checked={!endDateField.value}
              onChange={(_, v) => (v ? setValue(null) : setValue(new Date()))}
            />
          }
          label="I am currently working here"
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <FormikDatePicker
          required
          views={["year", "month"]}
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
          views={["year", "month"]}
          name="endDate"
          minDate={startDateField.value}
          maxDate={new Date()}
          minDateMessage="End date can't be before start date"
          maxDateMessage="End date can't be past today's date"
          fullWidth
        />
      </Grid>
    </Grid>
  );
};

export default ExperiencesForm;
