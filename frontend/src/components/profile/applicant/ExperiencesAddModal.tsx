import React, { useState } from "react";
import { useMutation } from "@apollo/react-hooks";
import ItemOperationDialog from "../../ItemOperationDialog";
import {
  AddApplicantExperienceMutation,
  AddApplicantExperienceMutationVariables,
  Scalars
} from "../../../generated/graphqlTypes";
import { ADD_APPLICANT_EXPERIENCE, APPLICANT } from "../../../apollo/operations/applicantOperations";
import ExperiencesForm, { ExperiencesFormType } from "./ExperiencesForm";
import { updateCacheAfterDelete, updateCacheAfterCreate } from "../../../utils/utils";
import withAuthentication, { AuthInjectedProps } from "../../../hocs/withAuthentication";

const initialFormState = ({
  endDate: "",
  description: "",
  companyName: "",
  startDate: ""
} as unknown) as ExperiencesFormType;

interface ExperiencesAddModalProps extends AuthInjectedProps{
// type ExperiencesAddModalProps = {
  // existingExperiences: Experience[];
  // open: boolean;
  // setOpen: (open: boolean) => void;
  // onSave: (
  //   experiences: Experience[]
  // ) => Promise<ExecutionResult<UpdateApplicantExperiencesMutation>>;
  // loading: boolean;
  open: boolean;
  onClose: () => void;
};

const ExperiencesAddModal: React.FC<ExperiencesAddModalProps> = ({ open, onClose, user }) => {
  const [experience, setExperience] = useState(initialFormState);
  const [addExperience, { loading }] = useMutation<
      AddApplicantExperienceMutation,
      AddApplicantExperienceMutationVariables
      >(ADD_APPLICANT_EXPERIENCE);

  const handleSave = () => {
    addExperience({
      variables: {
        experienceFields: experience
      },
      update: (cache, mutationResult) => {
        updateCacheAfterCreate(
            cache,
            APPLICANT,
            mutationResult.data.addApplicantExperience,
            { id: user.uid },
            "experience"
        );
      }
    }).then(() => {
      onClose();
    });
  };

  const handleCancel = () => {
    setExperience(initialFormState);
    onClose();
  };

  return (
      <ItemOperationDialog
          open={open}
          onClose={handleCancel}
          title="Add Experience"
          onSave={handleSave}
          loadingSave={loading}
      >
        <ExperiencesForm experience={experience} setExperience={setExperience} />
      </ItemOperationDialog>
  );
};

export default withAuthentication(ExperiencesAddModal);
