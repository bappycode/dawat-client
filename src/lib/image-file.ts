// Rules for a photo someone wants to upload. The browser checks them first (to answer quickly),
// and the upload route checks them again on the server (because the browser can be tricked).
export const maxImageMb = 4; // Vercel refuses request bodies over about 4.5 MB
export const maxImageBytes = maxImageMb * 1024 * 1024;

const allowedImageTypes = ["image/jpeg", "image/png", "image/webp"];
export const imageAccept = allowedImageTypes.join(","); // for <input type="file" accept="...">

// Browser check. Returns a message to show, or null when the photo is fine.
export const validateImageFile = (file: File) => {
  if (!allowedImageTypes.includes(file.type)) {
    return "Use a JPG, PNG or WebP photo";
  }
  if (file.size > maxImageBytes) {
    return `Photo must be ${maxImageMb} MB or smaller`;
  }
  return null;
};

// Server check. A file's name and type come from the visitor and can say anything,
// so we look at the first bytes, which tell what the file really is.
export const looksLikeSupportedImage = (bytes: Uint8Array) => {
  const startsWith = (signature: number[], offset = 0) => signature.every((byte, i) => bytes[offset + i] === byte);

  const isJpeg = startsWith([0xff, 0xd8, 0xff]);
  const isPng = startsWith([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const isWebp = startsWith([0x52, 0x49, 0x46, 0x46]) && startsWith([0x57, 0x45, 0x42, 0x50], 8); // "RIFF" .... "WEBP"

  return isJpeg || isPng || isWebp;
};
