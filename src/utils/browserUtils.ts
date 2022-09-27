// https://developer.mozilla.org/en-US/docs/Web/HTTP/Browser_detection_using_the_user_agent#avoiding_user_agent_detection
import { NavigateOptions } from "@reach/router";
import { navigate } from "gatsby";

export const isMobile = () => {
  let hasTouchScreen: boolean;
  if ("maxTouchPoints" in navigator) {
    hasTouchScreen = navigator.maxTouchPoints > 0;
  } else {
    const mQ = matchMedia?.("(pointer:coarse)");
    if (mQ?.media === "(pointer:coarse)") {
      hasTouchScreen = !!mQ.matches;
    } else if ("orientation" in window) {
      hasTouchScreen = true; // deprecated, but good fallback
    } else {
      // Only as a last resort, fall back to user agent sniffing
      const UA = navigator.userAgent;
      hasTouchScreen =
        /\b(BlackBerry|webOS|iPhone|IEMobile)\b/i.test(UA) ||
        /\b(Android|Windows Phone|iPad|iPod)\b/i.test(UA);
    }
  }
  return hasTouchScreen;
}

export const getQueryParams = () => new URLSearchParams(window.location.search);

export const getPathname = (url: string) => {
  return url.split(/[?#]/)[0];
};

export const toPathWithOldQueryParams = (pathname: string) => {
  return `${pathname}${window.location.search}`;
}

/**
 * Navigation that keeps current query params in redirected page
 */
export const navigateWithOldParams = (pathname: string, options?: NavigateOptions<{}>) => {
  return navigate(toPathWithOldQueryParams(pathname), options)
}
