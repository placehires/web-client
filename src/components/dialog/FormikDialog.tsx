import { displayFieldError, ErrorToFieldName } from "@matchii-dev/react-component-library";
import { Dialog, DialogContent, DialogProps } from "@material-ui/core";
import { Form, Formik, FormikConfig, FormikProps } from "formik";
import { FormikValues } from "formik/dist/types";
import React, { useCallback, useEffect, useState } from "react";
import { useConfirmDialog } from "../../hooks/dialogHooks";
import { alertError } from "../../utils/popupUtils";
import DialogSaveDeleteActions from "./DialogSaveDeleteActions";
import DialogTitleWithClose from "./DialogTitleWithClose";

type FormikSubmit<V> = FormikConfig<V>["onSubmit"];

type InnerDialogProps = {
  children: React.ReactNode;
  /**
   * Close callback
   */
  onClose: () => void;
  /**
   * Title of Dialog
   */
  title: string;
  /**
   * Text for save button. Defaults to "Save"
   */
  saveText?: string;
};

export type FormikDialogProps<V> = Pick<DialogProps, "open" | "onExited"> &
  InnerDialogProps & {
    /**
     * Max width for dialog. Defaults to "sm"
     */
    maxWidth?: "xs" | "sm" | "md" | "lg" | "xl" | false;
    /**
     * Formik config - if want to use form inside. OnSubmit is replaced with separate onSaveSubmit
     * and onDeleteSubmit.
     * Both of those operations automatically reset the form and close the modal on success.
     */
    formikConfig: Omit<FormikConfig<V>, "onSubmit"> & {
      onSaveSubmit: FormikSubmit<V>;
      onDeleteSubmit?: FormikSubmit<V>;
      /**
       * Show confirm on delete, set to string for custom confirm title.
       * Defaults to "Confirm to delete".
       */
      confirmDelete?: boolean | string;
      /**
       * Error to fieldName object.
       * Pass this if want to catch onSubmit server errors, and display field error messages
       */
      errorsToFieldName?: ErrorToFieldName | (() => ErrorToFieldName);
    };
  };

/**
 * A custom dialog with (optional) save and delete buttons
 */
const FormikDialog = <Values extends FormikValues>({
  open,
  maxWidth,
  formikConfig,
  onExited,
  ...innerDialogProps
}: FormikDialogProps<Values>) => {
  const { onDeleteSubmit, onSaveSubmit, errorsToFieldName, confirmDelete = true } = formikConfig;
  const [submitDelete, setSubmitDelete] = useState(false);
  const showDeleteConfirm = useConfirmDialog(() => setSubmitDelete(true), {
    title: typeof confirmDelete === "string" ? confirmDelete : "Confirm to delete",
    confirmText: "Delete"
  });

  const onSubmit: FormikSubmit<Values> = async (values, formikHelpers) => {
    const handleSuccess = () => {
      innerDialogProps.onClose();
    };
    try {
      if (submitDelete) {
        await onDeleteSubmit(values, formikHelpers);
      } else {
        await onSaveSubmit(values, formikHelpers);
      }
      handleSuccess();
    } catch (err) {
      if (errorsToFieldName) {
        const errorsToFieldNamesObj =
          typeof errorsToFieldName === "function" ? errorsToFieldName() : errorsToFieldName;
        if (!displayFieldError(err, formikHelpers, errorsToFieldNamesObj)) {
          alertError(err.message);
        }
      } else {
        alertError(err.message);
      }
    }
    setSubmitDelete(false);
  };

  const onDelete = useCallback(() => {
    if (confirmDelete) showDeleteConfirm();
    else setSubmitDelete(true);
  }, [setSubmitDelete, confirmDelete, showDeleteConfirm]);

  return (
    <Dialog
      open={open}
      onClose={innerDialogProps.onClose}
      maxWidth={maxWidth}
      fullWidth
      onExited={onExited}
    >
      <Formik {...{ ...formikConfig, onSubmit }}>
        {(formikProps) => (
          <InnerForm
            submitDelete={submitDelete}
            onDelete={formikConfig.onDeleteSubmit ? onDelete : undefined}
            {...innerDialogProps}
            {...formikProps}
          />
        )}
      </Formik>
    </Dialog>
  );
};

const InnerForm: React.FC<
  FormikProps<any> &
    FormikDialogInnerProps & {
      submitDelete: boolean;
    }
> = ({ submitDelete, submitForm, saveText, onClose, title, onDelete, children, isSubmitting }) => {
  useEffect(() => {
    if (submitDelete) {
      submitForm();
    }
    // eslint-disable-next-line
  }, [submitDelete]);

  return (
    <Form>
      <ItemOperationDialogInner
        saveText={saveText}
        title={title}
        onDelete={onDelete}
        onClose={onClose}
        loadingDelete={isSubmitting && submitDelete}
        loadingSave={isSubmitting && !submitDelete}
      >
        {children}
      </ItemOperationDialogInner>
    </Form>
  );
};

type FormikDialogInnerProps = InnerDialogProps & {
  onDelete?: () => void;
  loadingSave?: boolean;
  loadingDelete?: boolean;
};

/** Memoized to not rerender when formik context changes */
const ItemOperationDialogInner: React.FC<FormikDialogInnerProps> = React.memo(
  ({ children, onClose, title, onDelete, loadingSave, loadingDelete, saveText }) => {
    return (
      <>
        <DialogTitleWithClose onClose={onClose}>{title}</DialogTitleWithClose>
        <DialogContent dividers>{children}</DialogContent>
        <DialogSaveDeleteActions
          loadingSave={loadingSave}
          onDelete={onDelete}
          loadingDelete={loadingDelete}
          saveText={saveText}
        />
      </>
    );
  }
);

export default FormikDialog;
