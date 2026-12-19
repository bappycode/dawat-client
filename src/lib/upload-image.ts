import { validateImageFile } from "@/lib/image-file";

// Browser side: sends one photo to our /api/upload route and returns the link to it.
// Throws an Error whose message is ready to show to the person.
export const uploadImage = async (file: File) => {
  const problem = validateImageFile(file);
  if (problem) {
    throw new Error(problem);
  }

  const body = new FormData();
  body.append("file", file);

  let response: Response;
  try {
    response = await fetch("/api/upload", { method: "POST", body });
  } catch {
    throw new Error("Could not reach the server. Check your connection and try again.");
  }

  const result: { url?: string; message?: string } | null = await response.json().catch(() => null);
  if (!response.ok || !result?.url) {
    throw new Error(result?.message ?? "The photo could not be uploaded. Please try again.");
  }

  return result.url;
};
