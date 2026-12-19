// The only websites we load photos from. next.config.ts uses this same list for next/image,
// and the avatar checks it too, so a strange photo link saved on an account can never break a page.
//   i.ibb.co                   our uploads (ImgBB)
//   lh3.googleusercontent.com  profile photos that come with "Continue with Google"
//   images.unsplash.com        the demo packages
export const allowedImageHosts = ["i.ibb.co", "lh3.googleusercontent.com", "images.unsplash.com"];

export const isAllowedImageUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && allowedImageHosts.includes(url.hostname);
  } catch {
    return false; // not a web address at all
  }
};
