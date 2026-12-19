import type { ComponentProps } from "react";
import { Input } from "@/components/ui/input";
import { FieldWrapper } from "./field-wrapper";

type FormFieldProps = ComponentProps<typeof Input> & {
  id: string;
  label: string;
  error?: string; // the message shown under the field
  hint?: string;
};

// A label, an input and its error message, kept together so every form looks the same
export const FormField = ({ id, label, error, hint, ...inputProps }: FormFieldProps) => (
  <FieldWrapper id={id} label={label} error={error} hint={hint}>
    <Input
      id={id}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${id}-error` : undefined}
      {...inputProps}
    />
  </FieldWrapper>
);
