import React, { useState } from "react";
import { useMutation } from "@apollo/react-hooks";
import ItemOperationDialog from "../../ItemOperationDialog";
import {
  AddApplicantExperienceMutation,
  AddApplicantExperienceMutationVariables,
  Scalars
} from "../../../generated/graphqlTypes";
import {
  ADD_APPLICANT_EXPERIENCE,
  APPLICANT
} from "../../../apollo/operations/applicantOperations";
import ExperiencesForm, { ExperiencesFormType } from "./ExperiencesForm";
import { updateCacheAfterRemove, updateCacheAfterAdd } from "../../../utils/utils";
import withAuthentication, { AuthInjectedProps } from "../../../hocs/withAuthentication";

const initialFormState = ({
  description: "",
  companyName: "",
  startDate: new Date(),
  endDate: new Date(),
} as unknown) as ExperiencesFormType;

interface ExperiencesAddModalProps extends AuthInjectedProps {
  open: boolean;
  onClose: () => void;
}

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
        updateCacheAfterAdd(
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
