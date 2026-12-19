import type { ComponentProps } from "react";
import { Textarea } from "@/components/ui/textarea";
import { FieldWrapper } from "./field-wrapper";

type FormTextareaProps = ComponentProps<typeof Textarea> & {
  id: string;
  label: string;
  error?: string;
  hint?: string;
};

// A label, a text area and its error message. The twin of FormField, for longer text.
export const FormTextarea = ({ id, label, error, hint, ...textareaProps }: FormTextareaProps) => (
  <FieldWrapper id={id} label={label} error={error} hint={hint}>
    <Textarea
      id={id}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${id}-error` : undefined}
      {...textareaProps}
    />
  </FieldWrapper>
);
