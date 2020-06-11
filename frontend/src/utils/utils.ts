import { DataProxy } from "apollo-cache";
import { DocumentNode } from "graphql";
import { alertError } from "../services/notificationService";

export const updateCacheAfterDelete = (
  cache: DataProxy,
  query: DocumentNode,
  queryName: string,
  id: string,
  variables?: Record<string, unknown>
) => {
  const current = cache.readQuery<any>({ query, variables });
  const updated = current[queryName].filter((a: any) => a.id !== id);
  cache.writeQuery({
    query,
    variables,
    data: { [queryName]: updated }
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
    return alertError("Please choose an image smaller than 5MB");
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
