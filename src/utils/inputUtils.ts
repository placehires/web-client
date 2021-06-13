import { FormikHelpers } from "formik";
import { ChangeEvent, Dispatch, SetStateAction } from "react";
import { SelectOption } from "../constants/general";
import { ErrorCode } from "../generated/graphqlTypes";
import { isApolloErrorWithOneOfCodes } from "./graphqlUtils";
import { alertError } from "./popupUtils";
import { keyInObj } from "./utils";

export const handleImagePreview = (
  file: File,
  setImage: (image: any) => void,
  setPreview: (preview: any) => void,
  maxSize = 5242880
) => {
  if (file.size > maxSize) {
    alertError("Please choose an image smaller than 5MB");
    return;
  }
  setImage(file);
  const reader = new FileReader();
  reader.onloadend = () => {
    setPreview(reader.result);
  };
  if (file) reader.readAsDataURL(file);
};

export const findLabel = (options: SelectOption[], value: string | number) => {
  const result = options.find((option) => option.value === value);
  return result && result.label;
};

export const handleInputChangeWithName = <T>(
  e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
  targetObj: T,
  setTargetObj: Dispatch<SetStateAction<T>>
) => {
  const { name, type } = e.target;
  let value = e.target.value as any;
  if (type === "number") {
    if (value === "" && keyInObj(targetObj, name) && targetObj[name]) return;
    value = parseInt(value);
  }
  setTargetObj({
    ...targetObj,
    [name]: value
  });
};

/**
 * Find options based on their identifiers.
 * Useful to remove some options from Autocomplete options
 */
export const removeOptions = <
  I extends string | number,
  O extends {
    [k in K]: I;
  },
  K extends string
>(
  selectedIdentifiers: I[] | undefined,
  options: O[],
  optIdentifierKey: K
) => {
  if (!selectedIdentifiers || selectedIdentifiers.length === 0) return options;
  if (!options) return [];
  const selectedIdentifiersSet = new Set(selectedIdentifiers);
  return options.filter((opt) => !selectedIdentifiersSet.has(opt[optIdentifierKey]));
};

/**
 * Find selected options based on their identifiers.
 * Useful to get initial options for Autocomplete
 */
export const findSelectedOptions = <
  I extends string | number,
  O extends {
    [k in K]: I;
  },
  K extends string
>(
  selectedIdentifiers: I[] | undefined,
  options: O[],
  optIdentifierKey: K
) => {
  if (!selectedIdentifiers || !options || selectedIdentifiers.length === 0) return [];
  const identifierToOptionMap = {} as Record<string | number, O>;
  options.forEach((opt) => {
    identifierToOptionMap[opt[optIdentifierKey]] = opt;
  });
  return selectedIdentifiers.map((identifier) => identifierToOptionMap[identifier]);
};

/**
 * Same as findSelectedOptions, but for a single object
 */
export const findSelectedOption = <
  I extends string | number,
  O extends {
    [k in K]?: I;
  },
  K extends string
>(
  selectedIdentifier: I | undefined,
  options: O[],
  optIdentifierKey: K
) => {
  return findSelectedOptions(
    selectedIdentifier && [selectedIdentifier],
    options,
    optIdentifierKey
  )[0];
};

/** Below are Formik utils */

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
    let { message } = err;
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
  const initValues = emptyValues;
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
