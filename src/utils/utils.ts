import { formatDistanceToNow } from "date-fns";
import { ChangeEvent, Dispatch, SetStateAction, SyntheticEvent } from "react";
import { VIDEO_EVENT_NAME } from "../constants/analytics";
import { analytics } from "../services/firebaseService";
import { alertError } from "./popupUtils";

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

export type LabelOptions = {
  value: string | number;
  label: string;
};

export const findLabel = (options: LabelOptions[], value: string | number) => {
  const result = options.find((option) => option.value === value);
  return result && result.label;
};

export const separateString = (str: string, separator = ",") => {
  const whiteSpacesRegex = /^\s*$/;
  return str.split(separator).filter((e) => !whiteSpacesRegex.test(e));
};

export const keyInObj = <T>(obj: T, key: any): key is keyof T => {
  return Object.prototype.hasOwnProperty.call(obj, key);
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

export const logVideoEvent = (
  eventName: string,
  e:
    | SyntheticEvent<HTMLVideoElement>
    | {
        title: string;
        duration: number;
        currentTime: number;
      }
) => {
  const params = "currentTarget" in e ? e.currentTarget : e;
  const { title, duration, currentTime } = params;
  if (!title) return;
  analytics.logEvent(VIDEO_EVENT_NAME, {
    video_event: eventName,
    video_title: title,
    video_duration: duration,
    video_position: currentTime
  });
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

export const formatDistanceToNowWithoutApproximation = (
  ...args: Parameters<typeof formatDistanceToNow>
) => {
  return formatDistanceToNow(...args).replace(/(about|over|almost|less than) /g, "");
};

export const logPassThrough = <P>(logItem: P) => {
  console.log(logItem);
  return logItem;
};
