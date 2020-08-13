import React, { useState } from "react";
import { useMutation } from "@apollo/react-hooks";
import ItemOperationDialog from "../../ItemOperationDialog";
import {
  AddApplicantEducationMutation,
  AddApplicantEducationMutationVariables,
  Scalars
} from "../../../generated/graphqlTypes";
import { ADD_APPLICANT_EDUCATION, APPLICANT } from "../../../apollo/operations/applicantOperations";
import EducationForm, { EducationFormType } from "./EducationForm";
import { updateCacheAfterDelete, updateCacheAfterCreate } from "../../../utils/utils";
import withAuthentication, { AuthInjectedProps } from "../../../hocs/withAuthentication";

const initialFormState = ({
  degree: "",
  endYear: "",
  field: "",
  grade: "",
  institution: "",
  startYear: ""
} as unknown) as EducationFormType;

interface EducationAddModalProps extends AuthInjectedProps {
  open: boolean;
  onClose: () => void;
}

const EducationAddModal: React.FC<EducationAddModalProps> = ({ open, onClose, user }) => {
  const [education, setEducation] = useState(initialFormState);
  const [addEducation, { loading }] = useMutation<
    AddApplicantEducationMutation,
    AddApplicantEducationMutationVariables
  >(ADD_APPLICANT_EDUCATION);

  const handleSave = () => {
    addEducation({
      variables: {
        educationFields: education
      },
      update: (cache, mutationResult) => {
        updateCacheAfterCreate(
          cache,
          APPLICANT,
          mutationResult.data.addApplicantEducation,
          { id: user.uid },
          "education"
        );
      }
    }).then(() => {
      onClose();
    });
  };

  const handleCancel = () => {
    setEducation(initialFormState);
    onClose();
  };

  return (
    <ItemOperationDialog
      open={open}
      onClose={handleCancel}
      title="Add Education"
      onSave={handleSave}
      loadingSave={loading}
    >
      <EducationForm education={education} setEducation={setEducation} />
    </ItemOperationDialog>
  );
};

export default withAuthentication(EducationAddModal);
