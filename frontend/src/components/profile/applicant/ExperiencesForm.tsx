import React, { ChangeEvent, Dispatch, SetStateAction } from "react";
import { Grid, TextField } from "@material-ui/core";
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
                <TextField
                    required
                    type="date"
                    name="startDate"
                    value={startDate}
                    onChange={handleInputChange}
                    variant="outlined"
                    fullWidth
                    label="Start Date"
                />
            </Grid>
            <Grid item xs={12} sm={6}>
                <TextField
                    required
                    type="date"
                    name="endDate"
                    value={endDate}
                    onChange={handleInputChange}
                    variant="outlined"
                    fullWidth
                    label="End Date"
                />
            </Grid>
        </Grid>
    );
};

export default ExperiencesForm;
