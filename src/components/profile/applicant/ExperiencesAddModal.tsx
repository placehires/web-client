import React, { useState } from "react";
import { useAddApplicantExperienceMutation } from "../../../generated/graphqlHooks";
import { ApplicantDocument } from "../../../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../../../hocs/withAuthentication";
import { updateCacheAfterAdd } from "../../../utils/graphql";
import ItemOperationDialog from "../../dialog/ItemOperationDialog";
import ExperiencesForm, { ExperiencesFormType } from "./ExperiencesForm";

const initialFormState = {
  description: "",
  companyName: "",
  startDate: new Date(),
  endDate: new Date()
} as unknown as ExperiencesFormType;

interface ExperiencesAddModalProps extends AuthInjectedProps {
  open: boolean;
  onClose: () => void;
}

const ExperiencesAddModal: React.FC<ExperiencesAddModalProps> = ({ open, onClose, user }) => {
  const [experience, setExperience] = useState(initialFormState);
  const [addExperience, { loading }] = useAddApplicantExperienceMutation();

  const handleSave = () => {
    addExperience({
      variables: {
        experienceFields: experience
      },
      update: (cache, mutationResult) => {
        updateCacheAfterAdd(cache, ApplicantDocument, mutationResult.data.addApplicantExperience, {
          queryVariables: { id: user.uid },
          toUpdateListName: "experience"
        });
      }
    }).then(() => {
      handleCancel();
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
