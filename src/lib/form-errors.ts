import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { toast } from "sonner";
import { ApiError } from "@/lib/api-client";

// When the API says "no" to a form, show what it said:
// - field messages (for example "Business name must be at least 2 characters") go under the right box
// - everything else (server down, not allowed ...) goes into a toast
export const showApiError = <T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  fallbackMessage: string,
) => {
  if (!(error instanceof ApiError)) {
    toast.error(fallbackMessage);
    return;
  }

  for (const fieldError of error.errors ?? []) {
    setError(fieldError.field as Path<T>, { message: fieldError.message });
  }
  toast.error(error.message);
};
