import { updateCacheAfterAdd } from "@matchii-dev/react-component-library";
import React, { useState } from "react";
import { useAddApplicantEducationMutation } from "../../../generated/graphqlHooks";
import { ApplicantDocument } from "../../../generated/graphqlTypes";
import withAuthentication, { AuthInjectedProps } from "../../../hocs/withAuthentication";
import ItemOperationDialog from "../../dialog/ItemOperationDialog";
import EducationForm, { EducationFormType } from "./EducationForm";

const initialFormState = {
  degree: "",
  field: "",
  grade: "",
  institution: "",
  startYear: new Date().getFullYear(),
  endYear: new Date().getFullYear()
} as EducationFormType;

interface EducationAddModalProps extends AuthInjectedProps {
  open: boolean;
  onClose: () => void;
}

const EducationAddModal: React.FC<EducationAddModalProps> = ({ open, onClose, user }) => {
  const [education, setEducation] = useState(initialFormState);
  const [addEducation, { loading }] = useAddApplicantEducationMutation();

  const handleSave = () => {
    addEducation({
      variables: {
        educationFields: education
      },
      update: (cache, mutationResult) => {
        updateCacheAfterAdd(cache, ApplicantDocument, mutationResult.data.addApplicantEducation, {
          queryVariables: { id: user.uid },
          toUpdateListName: "education"
        });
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
