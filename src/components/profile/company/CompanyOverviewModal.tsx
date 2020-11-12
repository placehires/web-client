import { useMutation } from "@apollo/client";
import { Grid, TextField } from "@material-ui/core";
import React, { useState } from "react";

import { UPDATE_COMPANY } from "../../../apollo/operations/companyOperations.graphql";
import { COMPANY_SIZE_OPTIONS } from "../../../constants/general";
import {
  Company,
  UpdateCompanyMutation,
  UpdateRecruiterMutationVariables
} from "../../../generated/graphqlTypes";
import { isValidURL } from "../../../utils/utils";
import ItemOperationDialog from "../../ItemOperationDialog";

type CompanyOverviewModalProps = {
  defaultValues: Company;
  open: boolean;
  setOpen: (open: boolean) => void;
};

const CompanyOverviewModal: React.FC<CompanyOverviewModalProps> = ({
  defaultValues,
  open,
  setOpen
}) => {
  const [formValues, setFormValues] = useState(defaultValues);
  const [errorURL, setErrorURL] = useState("");
  const [updateCompany, { loading }] = useMutation<
    UpdateCompanyMutation,
    UpdateRecruiterMutationVariables
  >(UPDATE_COMPANY);

  const handleFormChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    setFormValues({ ...formValues, [e.target.name]: e.target.value });
  };

  const handleCompanySizeChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => {
    const value = e.target.value;
    let size = defaultValues.companySize;
    if (value) size = parseInt(value);
    setFormValues({ ...formValues, companySize: size });
  };

  const handleClose = () => setOpen(false);

  const handleUpdate = () => {
    if (formValues.website && !isValidURL(formValues.website)) {
      return setErrorURL("Please provide a valid URL");
    }
    updateCompany({
      variables: formValues
    }).then(handleClose);
    setErrorURL("");
  };

  return (
    <ItemOperationDialog
      open={open}
      onClose={handleClose}
      title="Edit Company Overview"
      onSave={handleUpdate}
      loadingSave={loading}
    >
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            value={formValues.overview || ""}
            onChange={handleFormChange}
            variant="outlined"
            required
            fullWidth
            label="Overview"
            name="overview"
            multiline
            rows={4}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            value={formValues.website || ""}
            onChange={handleFormChange}
            name="website"
            variant="outlined"
            fullWidth
            label="Website"
            error={!!errorURL}
            helperText={errorURL}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            value={formValues.industry || ""}
            onChange={handleFormChange}
            name="industry"
            variant="outlined"
            required
            fullWidth
            label="Industry"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            value={formValues.headquarters || ""}
            onChange={handleFormChange}
            name="headquarters"
            variant="outlined"
            required
            fullWidth
            label="Headquarters"
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            value={formValues.companySize}
            onChange={handleCompanySizeChange}
            select
            required
            fullWidth
            name="companySize"
            label="Company Size"
            SelectProps={{
              native: true
            }}
            variant="outlined"
          >
            {COMPANY_SIZE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </TextField>
        </Grid>
      </Grid>
    </ItemOperationDialog>
  );
};

export default CompanyOverviewModal;
