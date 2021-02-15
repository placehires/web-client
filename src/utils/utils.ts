import { DataProxy } from "@apollo/client";
import { formatDistanceToNow } from "date-fns";
import { DocumentNode } from "graphql";
import { ChangeEvent, Dispatch, SetStateAction, SyntheticEvent } from "react";
import { VIDEO_EVENT_NAME } from "../constants/analytics";
import { analytics } from "../services/firebaseService";
import { alertError } from "../services/notificationService";

export const updateCacheAfterAdd = (
  cache: DataProxy,
  query: DocumentNode,
  createdObject: any,
  variables?: Record<string, unknown>,
  toUpdateListName?: string // if the cache array we want to update is nested inside query data
) => {
  const current = cache.readQuery<any>({ query, variables });
  const updatedData = Object.keys(current).reduce((acc, queryName) => {
    let queryData = current[queryName];
    if (Array.isArray(queryData)) queryData = [...queryData, createdObject];
    else if (Array.isArray(queryData[toUpdateListName]))
      queryData = {
        ...queryData,
        [toUpdateListName]: [...queryData[toUpdateListName], createdObject]
      };
    acc[queryName] = queryData;
    return acc;
  }, {} as any);
  cache.writeQuery({
    query,
    variables,
    data: updatedData
  });
};

export const updateCacheAfterRemove = (
  cache: DataProxy,
  query: DocumentNode,
  deleteId: string,
  variables?: Record<string, unknown>,
  toUpdateListName?: string // if the cache array we want to update is nested inside query data
) => {
  const current = cache.readQuery<any>({ query, variables });
  const updatedData = Object.keys(current).reduce((acc, queryName) => {
    let queryData = current[queryName];
    if (Array.isArray(queryData)) queryData = queryData.filter((a: any) => a.id !== deleteId);
    else if (Array.isArray(queryData[toUpdateListName]))
      queryData = {
        ...queryData,
        [toUpdateListName]: queryData[toUpdateListName].filter((a: any) => a.id !== deleteId)
      };
    acc[queryName] = queryData;
    return acc;
  }, {} as any);
  cache.writeQuery({
    query,
    variables,
    data: updatedData
  });
};

// https://stackoverflow.com/questions/46155/how-to-validate-an-email-address-in-javascript
export const isValidEmail = (email: string) => {
  const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(email);
};

// https://stackoverflow.com/questions/5717093/check-if-a-javascript-string-is-a-url
export const isValidURL = (url: string) => {
  const re = new RegExp(
    "^(https?:\\/\\/)?" + // protocol
      "((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|" + // domain name
      "((\\d{1,3}\\.){3}\\d{1,3}))" + // OR ip (v4) address
      "(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*" + // port and path
      "(\\?[;&a-z\\d%_.~+=-]*)?" + // query string
      "(\\#[-a-z\\d_]*)?$",
    "i"
  ); // fragment locator
  return re.test(url);
};

export const isValidPassword = (password: string) => {
  return password.length >= 6;
};

// returns the link if it is a valid url, else return false
export const validatedLink = (link: string) => {
  return isValidURL(link) && link;
};

export const inBrowser = () => typeof window !== "undefined";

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

export const isFile = (value: any) =>
  (typeof File !== "undefined" && value instanceof File) ||
  (typeof Blob !== "undefined" && value instanceof Blob);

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

export const formatDistanceToNowWithoutApproximation = (
  ...args: Parameters<typeof formatDistanceToNow>
) => {
  return formatDistanceToNow(...args).replace(/(about|over|almost|less than) /g, "");
};
