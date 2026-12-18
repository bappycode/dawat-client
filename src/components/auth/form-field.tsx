import type { ComponentProps } from "react";
import { Input } from "@/components/ui/input";

type FormFieldProps = ComponentProps<typeof Input> & {
  id: string;
  label: string;
  error?: string; // the message shown under the field
};

// A label, an input and its error message, kept together so every form looks the same
export const FormField = ({ id, label, error, ...inputProps }: FormFieldProps) => (
  <div className="space-y-2">
    <label htmlFor={id} className="text-sm font-semibold text-ink">
      {label}
    </label>
    <Input
      id={id}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${id}-error` : undefined}
      {...inputProps}
    />
    {error && (
      <p id={`${id}-error`} className="px-2 text-sm text-danger">
        {error}
      </p>
    )}
  </div>
);
