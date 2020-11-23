import React, { useEffect, useState } from "react";

import {
  ApplicantDocument,
  Experience,
  useDeleteApplicantExperienceMutation,
  useUpdateApplicantExperienceMutation
} from "../../../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../../../hocs/withAuthentication";
import { updateCacheAfterRemove } from "../../../utils/utils";
import ItemOperationDialog from "../../dialog/ItemOperationDialog";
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
  const [updateExperience, { loading: loadingUpdate }] = useUpdateApplicantExperienceMutation();
  const [deleteExperience, { loading: loadingDelete }] = useDeleteApplicantExperienceMutation();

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
        updateCacheAfterRemove(cache, ApplicantDocument, id, { id: user.uid }, "experience");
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
