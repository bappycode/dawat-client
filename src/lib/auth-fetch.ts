import { ApiError, apiFetch, apiFetchWithMeta } from "@/lib/api-client";
import { clearApiToken, getApiToken } from "@/lib/auth-token";

// Sends a request with the signed-in user's token. If the API still says 401 (for example the token
// just expired), it throws the old token away, gets a fresh one and tries exactly once more.
const withToken = async <R>(send: (token: string | null) => Promise<R>): Promise<R> => {
  try {
    return await send(await getApiToken());
  } catch (error) {
    if (error instanceof ApiError && error.statusCode === 401) {
      clearApiToken();
      return send(await getApiToken());
    }
    throw error;
  }
};

// For calls to the API that need a signed-in user (used from client components).
// It adds the token for you. Returns just the data.
export const authFetch = <T>(path: string, options: RequestInit = {}) =>
  withToken((token) => apiFetch<T>(path, { ...options, token }));

// The same, for list replies: returns the data and the meta (total, page, limit, totalPages)
export const authFetchWithMeta = <T, M>(path: string, options: RequestInit = {}) =>
  withToken((token) => apiFetchWithMeta<T, M>(path, { ...options, token }));
