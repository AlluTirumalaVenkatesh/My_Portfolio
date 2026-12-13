// Adds the ImageKit "tr=f-auto" hint only to remote http(s) URLs.
// Local (bundled) assets are returned untouched.
export const withTr = (url = "") =>
  /^https?:\/\//.test(url)
    ? `${url}${url.includes("?") ? "&" : "?"}tr=f-auto`
    : url;
