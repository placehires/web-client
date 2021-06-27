import { formatDistanceToNow } from "date-fns";
import { SyntheticEvent } from "react";
import { VIDEO_EVENT_NAME } from "../constants/analytics";
import { analytics } from "../services/firebaseService";

export const separateString = (str: string, separator = ",") => {
  const whiteSpacesRegex = /^\s*$/;
  return str.split(separator).filter((e) => !whiteSpacesRegex.test(e));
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

/**
 *  Returns items sorted by their start, end dates - items with end date further
 *  away come first.
 *  Original array is not mutated.
 */
export const sortByStartEndDates = <T extends { startDate: Date; endDate?: Date }>(items: T[]) => {
  const copy = [...items];
  return copy.sort((e1, e2) => {
    if (e1.endDate === e2.endDate) {
      if (e1.startDate > e2.startDate) return -1;
      else if (e1.startDate < e2.startDate) return 1;
      else return 0;
    } else if (e1.endDate === null) {
      return -1;
    } else if (e2.endDate === null) {
      return 1;
    } else if (e1.endDate > e2.endDate) {
      return -1;
    } else {
      return 1;
    }
  });
};
