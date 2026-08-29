import React from 'react';
import { Control, FieldPath, FieldValues, useFormState } from 'react-hook-form';

interface FormFieldErrorProps<TFieldValues extends FieldValues = FieldValues> {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  className?: string;
}

export const FormFieldError = <TFieldValues extends FieldValues>({
  control,
  name,
  className = '',
}: FormFieldErrorProps<TFieldValues>): React.ReactElement | null => {
  // Subscribes ONLY to errors for this specific field name!
  const { errors } = useFormState({
    control,
    name,
  });

  const fieldError = errors[name];
  const errorMessage = typeof fieldError?.message === 'string' ? fieldError.message : null;

  if (!errorMessage) {
    return null;
  }
  console.log("renering error");

  return (
    <p className={`text-xs font-semibold text-red-500 ${className}`}>
      {errorMessage}
    </p>
  );
};
