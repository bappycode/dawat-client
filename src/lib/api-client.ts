type FieldError = { field: string; message: string };

// Every API reply has this shape (see 04-api-spec)
type ApiEnvelope<T> = {
  success: boolean;
  message: string;
  data?: T;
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

export const apiFetch = async <T>(path: string, options: ApiFetchOptions = {}): Promise<T> => {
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

  const body: ApiEnvelope<T> | null = await response.json().catch(() => null);

  if (!body) {
    throw new ApiError("The server sent an unexpected reply", response.status);
  }
  if (!response.ok || !body.success) {
    throw new ApiError(body.message, response.status, body.errors);
  }

  return body.data as T;
};
