import { updateCacheAfterRemove } from "@matchii-dev/react-component-library";
import React, { useEffect, useState } from "react";
import {
  useDeleteApplicantEducationMutation,
  useUpdateApplicantEducationMutation
} from "../../../generated/graphqlHooks";
import { ApplicantDocument, Education } from "../../../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../../../hocs/withAuthentication";
import ItemOperationDialog from "../../dialog/ItemOperationDialog";
import EducationForm from "./EducationForm";

interface EducationEditModalProps extends AuthInjectedProps {
  defaultEducation: Education;
  open: boolean;
  onClose: () => void;
}

const EducationEditModal: React.FC<EducationEditModalProps> = ({
  defaultEducation: { __typename, _id, ...educationFields },
  open,
  onClose,
  user
}) => {
  const [education, setEducation] = useState(educationFields);
  const [updateEducation, { loading: loadingUpdate }] = useUpdateApplicantEducationMutation();
  const [deleteEducation, { loading: loadingDelete }] = useDeleteApplicantEducationMutation();

  useEffect(() => {
    setEducation(educationFields);
  }, [_id]);

  // to reset the changes if not saved
  const handleCancel = () => {
    setEducation(educationFields);
    onClose();
  };

  const handleUpdate = () => {
    updateEducation({
      variables: {
        id: _id,
        educationFields: education
      }
    }).then(onClose);
  };

  const handleDelete = () => {
    deleteEducation({
      variables: {
        id: _id
      },
      update: (cache) => {
        updateCacheAfterRemove(cache, ApplicantDocument, _id, {
          queryVariables: { id: user.uid },
          toUpdateListName: "education"
        });
      }
    }).then(onClose);
  };

  return (
    <ItemOperationDialog
      open={open}
      onClose={handleCancel}
      title="Edit Education"
      onSave={handleUpdate}
      onDelete={handleDelete}
      loadingSave={loadingUpdate}
      loadingDelete={loadingDelete}
    >
      <EducationForm education={education} setEducation={setEducation} />
    </ItemOperationDialog>
  );
};

export default withAuthentication(EducationEditModal);
