import { NextResponse } from "next/server";
import { isAllowedImageUrl } from "@/lib/image-hosts";
import { looksLikeSupportedImage, maxImageBytes, maxImageMb } from "@/lib/image-file";
import { getSession } from "@/lib/session";

const fail = (message: string, status: number) => NextResponse.json({ message }, { status });

// POST /api/upload  (form data with one field called "file")
// The browser sends the photo here, and this server sends it on to ImgBB.
// That way the ImgBB key stays on the server and is never visible in the browser.
export const POST = async (request: Request) => {
  // Only signed-in people with an active account. Nobody can use our key anonymously.
  const session = await getSession();
  if (!session) {
    return fail("Please sign in to upload a photo", 401);
  }
  if (session.user.status !== "active") {
    return fail("Your account cannot upload photos", 403);
  }

  const apiKey = process.env.IMGBB_API_KEY;
  if (!apiKey) {
    return fail("Photo upload is not set up on this server", 503);
  }

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return fail("Choose a photo to upload", 400);
  }
  if (file.size > maxImageBytes) {
    return fail(`Photo must be ${maxImageMb} MB or smaller`, 413);
  }
  if (!looksLikeSupportedImage(new Uint8Array(await file.arrayBuffer()))) {
    return fail("Use a JPG, PNG or WebP photo", 400);
  }

  // ImgBB takes the key as a query parameter and the photo in a field called "image".
  // Careful: never log this address or the key, and never send them back to the browser.
  const body = new FormData();
  body.append("image", file);

  let response: Response;
  try {
    response = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      body,
    });
  } catch {
    return fail("Could not reach the photo service. Please try again.", 502);
  }

  const result: { data?: { url?: unknown } } | null = await response.json().catch(() => null);
  const url = result?.data?.url;

  // Only pass on a link we are willing to show later (an https link on our photo host)
  if (!response.ok || typeof url !== "string" || !isAllowedImageUrl(url)) {
    return fail("The photo service could not save the photo. Please try again.", 502);
  }

  return NextResponse.json({ url });
};
