import { authClient } from "@/lib/auth-client";

// The API token is kept in memory only (never in a cookie or localStorage).
// A page reload clears it, and we simply ask for a new one.
type CachedToken = { token: string; expiresAt: number };

let cached: CachedToken | null = null;
let pending: Promise<string | null> | null = null;

// Ask for a new token this long before the old one runs out
const REFRESH_BEFORE_EXPIRY_MS = 60 * 1000;

// A JWT is three parts separated by dots. The middle part holds the data, including `exp`
// (the expiry time in seconds).
const readExpiry = (token: string) => {
  const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(atob(payload)).exp * 1000;
};

const fetchNewToken = async () => {
  const { data, error } = await authClient.token();

  if (error || !data) {
    cached = null;
    return null; // not signed in
  }

  cached = { token: data.token, expiresAt: readExpiry(data.token) };
  return cached.token;
};

export const getApiToken = async () => {
  if (cached && cached.expiresAt - Date.now() > REFRESH_BEFORE_EXPIRY_MS) {
    return cached.token;
  }

  // If several components ask at the same moment, they all share one request
  if (!pending) {
    pending = fetchNewToken().finally(() => {
      pending = null;
    });
  }
  return pending;
};

// Call this on logout (and when the API says 401) so the old token is forgotten
export const clearApiToken = () => {
  cached = null;
};
