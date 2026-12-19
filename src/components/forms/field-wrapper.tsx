import type { ReactNode } from "react";

type FieldWrapperProps = {
  id: string;
  label: string;
  error?: string; // the message shown under the field
  hint?: string; // a small help text, hidden while there is an error
  children: ReactNode; // the input itself
};

// The label above and the error (or hint) below a form box. FormField and FormTextarea both use it,
// so every box in every form looks the same.
export const FieldWrapper = ({ id, label, error, hint, children }: FieldWrapperProps) => (
  <div className="space-y-2">
    <label htmlFor={id} className="text-sm font-semibold text-ink">
      {label}
    </label>
    {children}
    {error ? (
      <p id={`${id}-error`} className="px-2 text-sm text-danger">
        {error}
      </p>
    ) : (
      hint && <p className="px-2 text-sm text-muted-foreground">{hint}</p>
    )}
  </div>
);
