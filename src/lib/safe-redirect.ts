// After login we may send the user back to the page they wanted (the "next" address).
// Only allow paths on our own site. Something like "https://evil.com" or "//evil.com"
// would send people to another website, so those are ignored.
export const safeRedirectPath = (path?: string | null) => {
  if (!path || !path.startsWith("/") || path.startsWith("//") || path.startsWith("/\\")) {
    return null;
  }
  return path;
};
