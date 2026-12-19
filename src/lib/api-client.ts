type FieldError = { field: string; message: string };

// Every API reply has this shape (see 04-api-spec)
type ApiEnvelope<T, M = undefined> = {
  success: boolean;
  message: string;
  data?: T;
  meta?: M; // only list replies have it (total, page, ...)
  errors?: FieldError[];
};

// Thrown whenever a request fails. statusCode is 0 when the API could not be reached at all.
export class ApiError extends Error {
  statusCode: number;
  errors?: FieldError[];

  constructor(message: string, statusCode: number, errors?: FieldError[]) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

// `token` is optional. When given, it is sent as "Authorization: Bearer <token>".
type ApiFetchOptions = RequestInit & { token?: string | null };

// Sends the request and returns the whole reply, or throws an ApiError. The two functions below use it.
const request = async <T, M>(path: string, options: ApiFetchOptions): Promise<ApiEnvelope<T, M>> => {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not set");
  }

  const { token, ...fetchOptions } = options;

  let response: Response;
  try {
    response = await fetch(`${apiUrl}${path}`, {
      cache: "no-store",
      ...fetchOptions,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...fetchOptions.headers,
      },
    });
  } catch {
    throw new ApiError("Could not reach the server", 0);
  }

  const body: ApiEnvelope<T, M> | null = await response.json().catch(() => null);

  if (!body) {
    throw new ApiError("The server sent an unexpected reply", response.status);
  }
  if (!response.ok || !body.success) {
    throw new ApiError(body.message, response.status, body.errors);
  }

  return body;
};

// For replies with one thing in them: returns just the data
export const apiFetch = async <T>(path: string, options: ApiFetchOptions = {}): Promise<T> => {
  const body = await request<T, undefined>(path, options);
  return body.data as T;
};

// For list replies: returns the data and the meta (total, page, limit, totalPages)
export const apiFetchWithMeta = async <T, M>(path: string, options: ApiFetchOptions = {}) => {
  const body = await request<T, M>(path, options);
  return { data: body.data as T, meta: body.meta as M };
};
