export const SITE_NAME = "Loopcraft";
export const SITE_URL = "https://loopcraft-cpp.vercel.app";
export const SITE_DESCRIPTION =
  "Learn C++ through structured lessons, data structures, and readable competitive-programming solutions.";
export const AUTHOR = {
  name: "Bhanu Partap",
  url: "https://github.com/Bhanu-partap-13",
};

export const absoluteUrl = (path = "/") => new URL(path, `${SITE_URL}/`).toString();
