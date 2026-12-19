import "server-only";
import { headers } from "next/headers";
import { apiFetch } from "@/lib/api-client";
import { auth } from "@/lib/auth";

// Like apiFetch, but for SERVER components that need a signed-in user's data.
// The server asks Better Auth for a short-lived token for the person whose cookie came with the request,
// and sends it to the API as "Authorization: Bearer ...". The token never reaches the browser.
// (Client components use authFetch instead, which gets its token through the browser.)
export const serverApiFetch = async <T>(path: string, options: RequestInit = {}): Promise<T> => {
  const { token } = await auth.api.getToken({ headers: await headers() });

  return apiFetch<T>(path, { ...options, token });
};
