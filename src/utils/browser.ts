export const openNewTab = (url: string) => {
  const win = window.open(url);
  win?.focus();
};

export const navigateOut = (url: string) => {
  window.location.href = url;
};

export const inBrowser = () => typeof window !== "undefined";
