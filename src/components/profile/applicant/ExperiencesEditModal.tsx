import { useMutation } from "@apollo/react-hooks";
import React, { useEffect, useState } from "react";

import {
  APPLICANT,
  DELETE_APPLICANT_EXPERIENCES,
  UPDATE_APPLICANT_EXPERIENCES
} from "../../../apollo/operations/applicantOperations";
import {
  DeleteApplicantExperienceMutation,
  DeleteApplicantExperienceMutationVariables,
  Experience,
  UpdateApplicantExperienceMutation,
  UpdateApplicantExperienceMutationVariables
} from "../../../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../../../hocs/withAuthentication";
import { updateCacheAfterRemove } from "../../../utils/utils";
import ItemOperationDialog from "../../ItemOperationDialog";
import ExperiencesForm from "./ExperiencesForm";

interface ExperiencesEditModalProps extends AuthInjectedProps {
  defaultExperience: Experience;
  open: boolean;
  onClose: () => void;
}

const ExperienceEditModal: React.FC<ExperiencesEditModalProps> = ({
  defaultExperience: { __typename, id, ...experienceFields },
  open,
  onClose,
  user
}) => {
  const [experience, setExperience] = useState(experienceFields);
  const [updateExperience, { loading: loadingUpdate }] = useMutation<
    UpdateApplicantExperienceMutation,
    UpdateApplicantExperienceMutationVariables
  >(UPDATE_APPLICANT_EXPERIENCES);
  const [deleteExperience, { loading: loadingDelete }] = useMutation<
    DeleteApplicantExperienceMutation,
    DeleteApplicantExperienceMutationVariables
  >(DELETE_APPLICANT_EXPERIENCES);

  useEffect(() => {
    setExperience(experienceFields);
  }, [id]);

  // to reset the changes if not saved
  const handleCancel = () => {
    setExperience(experienceFields);
    onClose();
  };

  const handleUpdate = () => {
    updateExperience({
      variables: {
        id,
        experienceFields: experience
      }
    }).then(onClose);
  };

  const handleDelete = () => {
    deleteExperience({
      variables: {
        id
      },
      update: (cache) => {
        updateCacheAfterRemove(cache, APPLICANT, id, { id: user.uid }, "experience");
      }
    }).then(onClose);
  };

  return (
    <ItemOperationDialog
      open={open}
      onClose={handleCancel}
      title="Edit Experience"
      onSave={handleUpdate}
      onDelete={handleDelete}
      loadingSave={loadingUpdate}
      loadingDelete={loadingDelete}
    >
      <ExperiencesForm experience={experience} setExperience={setExperience} />
    </ItemOperationDialog>
  );
};

export default withAuthentication(ExperienceEditModal);
