import { FormikHelpers } from "formik/dist/types";
import { ErrorCode } from "../generated/graphqlTypes";
import { isApolloErrorWithOneOfCodes } from "./graphqlUtils";

export type ErrorHandlingObject = {
  errorCode: ErrorCode;
  customFieldErrorMessage: string;
};

/**
 * Maps error code (or status) to field name.
 */
export type ErrorToFieldName = {
  [errorCodeOrStatus in ErrorCode | number]?:
    | string
    | {
        fieldName: string;
        customErrorMessage: string;
      };
};

export const catchAndDisplayFieldError = <Values>(
  mutationPromise: Promise<unknown>,
  formikHelpers: FormikHelpers<Values>,
  fieldName: keyof Values,
  ...errorCodes: Array<ErrorCode | ErrorHandlingObject>
) => {
  mutationPromise.catch((err) => {
    if (!errorCodes.length) throw err;
    let codes = errorCodes as ErrorCode[];
    if (isCustomErrorMessageObjects(errorCodes)) {
      codes = errorCodes.map((item) => item.errorCode);
    }
    if (isApolloErrorWithOneOfCodes(err, ...codes)) {
      const { setSubmitting, setFieldError } = formikHelpers;
      setSubmitting(false);
      const errorCode = err.graphQLErrors[0]?.extensions?.code;
      setFieldError(
        fieldName as string,
        isCustomErrorMessageObjects(errorCodes)
          ? errorCodes.find((item) => {
              return item.errorCode === errorCode;
            })?.customFieldErrorMessage
          : err.message
      );
    } else {
      throw err;
    }
  });
};

/**
 * Displays formik field error message if error has matching code/status with `errorsToFieldName`
 * Returns true if there was a match - error was displayed, false otherwise.
 */
export const displayFieldError = <Values>(
  err: Error,
  formikHelpers: FormikHelpers<Values>,
  errorsToFieldName: ErrorToFieldName
) => {
  const errorCodes = Object.keys(errorsToFieldName) as ErrorCode[];
  if (!errorCodes.length) return null;
  if (isApolloErrorWithOneOfCodes(err, ...errorCodes)) {
    const { setSubmitting, setFieldError } = formikHelpers;
    setSubmitting(false);
    const errorCode = err.graphQLErrors[0]?.extensions?.code;
    const fieldNameOrObj = errorsToFieldName[errorCode];
    let fieldName = fieldNameOrObj as string;
    let message = err.message;
    if (fieldNameOrObj && typeof fieldNameOrObj !== "string") {
      fieldName = fieldNameOrObj.fieldName;
      message = fieldNameOrObj.customErrorMessage;
    }
    setFieldError(fieldName, message);
    return true;
  }
  return false;
};

/**
 * Gets initial values to pass to formik without extra fields
 * @param emptyValues Values used by empty form
 * @param filledValues Values used by none-empty form. Extra fields are removed.
 */
export const getInitialValues = <Values extends Record<string, any>>(
  emptyValues: Values,
  filledValues: Partial<Values>
) => {
  let initValues = emptyValues;
  if (filledValues) {
    Object.keys(emptyValues).forEach((key: keyof Values) => {
      initValues[key] = filledValues[key];
    });
  }
  return initValues;
};

const isCustomErrorMessageObjects = (
  objs: Array<ErrorCode | ErrorHandlingObject>
): objs is ErrorHandlingObject[] => {
  return !!objs.length && typeof objs[0] !== "string";
};
