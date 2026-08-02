import * as React from "react";
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";

import { FormLabel } from "@/components/ui/form-label";
import { Input } from "@/components/ui/input";

type FormInputProps<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label: string;
  placeholder?: string;
  type?: React.InputHTMLAttributes<HTMLInputElement>["type"];
  autoComplete?: string;
  disabled?: boolean;
  required?: boolean;
};

export function FormInput<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  type = "text",
  autoComplete,
  disabled,
  required,
}: FormInputProps<TFieldValues>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <div className="space-y-2">
          <FormLabel htmlFor={field.name}>
            {label} {required ? <span className="text-red-500">*</span> : null}
          </FormLabel>
          <Input
            {...field}
            id={field.name}
            type={type}
            placeholder={placeholder}
            autoComplete={autoComplete}
            disabled={disabled}
            required={required}
            value={field.value ?? ""}
            className={fieldState.error ? "border-red-500" : ""}
          />
          {fieldState.error ? (
            <p className="text-sm text-red-600">{fieldState.error.message}</p>
          ) : null}
        </div>
      )}
    />
  );
}
