import { formatDistanceToNow } from "date-fns";
import { SyntheticEvent } from "react";
import { VIDEO_EVENT_NAME } from "../constants/analytics";
import { analytics } from "../services/firebaseService";

export const separateString = (str: string, separator = ",") => {
  const whiteSpacesRegex = /^\s*$/;
  return str.split(separator).filter((e) => !whiteSpacesRegex.test(e));
};

export const keyInObj = <T>(obj: T, key: any): key is keyof T => {
  return Object.prototype.hasOwnProperty.call(obj, key);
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

export const logPassThrough = <P>(logItem: P) => {
  console.log(logItem);
  return logItem;
};
