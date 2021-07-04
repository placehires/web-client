import { useFormikContext } from "formik";
import React from "react";
import { useEmailPasswordAutofillRef } from "../hooks/authHooks";

type EPFormProps = Pick<
  React.FormHTMLAttributes<HTMLFormElement>,
  Exclude<keyof React.FormHTMLAttributes<HTMLFormElement>, "onReset" | "onSubmit">
>;

const EPForm: React.FC<EPFormProps> = (props) => {
  const { handleSubmit, handleReset, setFieldValue } = useFormikContext();

  const formRef = useEmailPasswordAutofillRef(
    (email) => setFieldValue("email", email),
    (password) => setFieldValue("password", password)
  );

  return <form ref={formRef} onReset={handleReset} onSubmit={handleSubmit} {...props} />;
};

export default EPForm;
