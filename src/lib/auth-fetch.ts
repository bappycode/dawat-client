import { ApiError, apiFetch } from "@/lib/api-client";
import { clearApiToken, getApiToken } from "@/lib/auth-token";

// For calls to the API that need a signed-in user (used from client components).
// It adds the token for you. If the API still says 401 (for example the token just
// expired), it throws the old token away, gets a fresh one and tries exactly once more.
export const authFetch = async <T>(path: string, options: RequestInit = {}): Promise<T> => {
  try {
    return await apiFetch<T>(path, { ...options, token: await getApiToken() });
  } catch (error) {
    if (error instanceof ApiError && error.statusCode === 401) {
      clearApiToken();
      return apiFetch<T>(path, { ...options, token: await getApiToken() });
    }
    throw error;
  }
};
