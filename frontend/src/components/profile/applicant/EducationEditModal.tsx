import React, { useEffect, useState } from "react";
import {
  DeleteApplicantEducationMutation,
  Education,
  UpdateApplicantEducationMutation,
  UpdateApplicantEducationMutationVariables,
  DeleteApplicantEducationMutationVariables
} from "../../../generated/graphqlTypes";
import { useMutation } from "@apollo/react-hooks";
import {
  APPLICANT,
  DELETE_APPLICANT_EDUCATION,
  UPDATE_APPLICANT_EDUCATION
} from "../../../apollo/operations/applicantOperations";
import ItemOperationDialog from "../../ItemOperationDialog";
import EducationForm from "./EducationForm";
import { updateCacheAfterDelete } from "../../../utils/utils";
import withAuthentication, { AuthInjectedProps } from "../../../hocs/withAuthentication";

interface EducationEditModalProps extends AuthInjectedProps {
  defaultEducation: Education;
  open: boolean;
  onClose: () => void;
}

const EducationEditModal: React.FC<EducationEditModalProps> = ({
  defaultEducation: { __typename, id, ...educationFields },
  open,
  onClose,
  user
}) => {
  const [education, setEducation] = useState(educationFields);
  const [updateEducation, { loading: loadingUpdate }] = useMutation<
    UpdateApplicantEducationMutation,
    UpdateApplicantEducationMutationVariables
  >(UPDATE_APPLICANT_EDUCATION);
  const [deleteEducation, { loading: loadingDelete }] = useMutation<
    DeleteApplicantEducationMutation,
    DeleteApplicantEducationMutationVariables
  >(DELETE_APPLICANT_EDUCATION);

  useEffect(() => {
    setEducation(educationFields);
  }, [id]);

  // to reset the changes if not saved
  const handleCancel = () => {
    setEducation(educationFields);
    onClose();
  };

  const handleUpdate = () => {
    updateEducation({
      variables: {
        id,
        educationFields: education
      }
    }).then(onClose);
  };

  const handleDelete = () => {
    deleteEducation({
      variables: {
        id
      },
      update: (cache) => {
        updateCacheAfterDelete(cache, APPLICANT, id, { id: user.uid }, "education");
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
