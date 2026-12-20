import type { ComponentProps } from "react";
import { Select } from "@/components/ui/select";
import { FieldWrapper } from "./field-wrapper";

type FormSelectProps = ComponentProps<typeof Select> & {
  id: string;
  label: string;
  error?: string;
  hint?: string;
};

// A label, a dropdown and its error message. Put the <option> elements inside it.
export const FormSelect = ({ id, label, error, hint, ...selectProps }: FormSelectProps) => (
  <FieldWrapper id={id} label={label} error={error} hint={hint}>
    <Select
      id={id}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${id}-error` : undefined}
      {...selectProps}
    />
  </FieldWrapper>
);
