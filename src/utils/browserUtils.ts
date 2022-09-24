export const getPathname = (url: string) => {
  console.log(url.split(/[?#]/)[0]);
  return url.split(/[?#]/)[0];
};
