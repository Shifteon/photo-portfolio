"use client";

import { Field } from "@base-ui-components/react/field";

export type InputType = React.HTMLInputTypeAttribute | "textArea";

export interface InputFieldProps {
  name: string;
  type: InputType;
  label?: string;
  value?: string | number;
  defaultValue?: string | number;
  description?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  onValueChange?: (
    value: string,
    eventDetails: Field.Control.ChangeEventDetails,
  ) => void;
}

export default function InputField({
  label,
  name,
  type,
  value,
  defaultValue,
  description,
  error,
  required,
  disabled,
  onValueChange,
}: InputFieldProps) {
  if (type === "hidden") {
    return (
      <Field.Root>
        <Field.Control
          type={type}
          name={name}
          value={value}
          defaultValue={defaultValue}
          required={required}
        />
      </Field.Root>
    );
  }

  const controlClassName =
    "w-full bg-transparent border border-outline rounded-[4px] px-4 py-3 text-surface-on placeholder:text-surface-on-variant/50 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors data-[invalid]:border-error data-[invalid]:text-error";

  return (
    <Field.Root
      className="flex w-full flex-col gap-1 data-[disabled]:opacity-50"
      disabled={disabled}
    >
      {label && (
        <Field.Label className="text-surface-on-variant mb-1 ml-1 text-sm font-medium">
          {label}
        </Field.Label>
      )}
      {type === "textArea" ? (
        <Field.Control
          type={type}
          name={name}
          value={value}
          defaultValue={defaultValue}
          required={required}
          className={controlClassName}
          render={<textarea />}
          onValueChange={onValueChange}
        />
      ) : (
        <Field.Control
          type={type}
          name={name}
          value={value}
          defaultValue={defaultValue}
          required={required}
          className={controlClassName}
          onValueChange={onValueChange}
        />
      )}
      {description && (
        <Field.Description className="text-surface-on-variant ml-4 text-xs">
          {description}
        </Field.Description>
      )}
      {error && (
        <Field.Error className="mt-1 ml-4 text-xs text-error">
          {error}
        </Field.Error>
      )}
    </Field.Root>
  );
}
