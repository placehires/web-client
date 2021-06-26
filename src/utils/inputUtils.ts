import { keyInObject } from "@matchii-dev/react-component-library";
import { ChangeEvent, Dispatch, SetStateAction } from "react";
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

export const handleInputChangeWithName = <T>(
  e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
  targetObj: T,
  setTargetObj: Dispatch<SetStateAction<T>>
) => {
  const { name, type } = e.target;
  let value = e.target.value as any;
  if (type === "number") {
    if (value === "" && keyInObject(targetObj, name) && targetObj[name]) return;
    value = parseInt(value);
  }
  setTargetObj({
    ...targetObj,
    [name]: value
  });
};
