import React, { useCallback } from 'react';
import { FastField, FieldProps } from 'formik';
import { OutlinedTextField } from '@workspace/ui/components/outlinedInputField';

type Transform = (v: string) => string;

type Props = {
  name: string;
  label: string;
  required?: boolean;
  id?: string;
  className?: string;
  transform?: Transform; // e.g., v => v.toUpperCase()
};

export const FormikOutlinedField: React.FC<Props> = ({
  name,
  label,
  required,
  id,
  className,
  transform,
}) => {
  const onChangeFactory = useCallback(
    (setFieldValue: (f: string, v: any, shouldValidate?: boolean) => void) =>
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value ?? '';
        setFieldValue(name, transform ? transform(val) : val);
      },
    [name, transform]
  );

  return (
    <FastField name={name}>
      {({ field, form, meta }: FieldProps) => (
        <OutlinedTextField
          id={id ?? name}
          className={className}
          label={label}
          required={required}
          value={field.value ?? ''}
          onChange={onChangeFactory(form.setFieldValue)}
          error={meta.touched && meta.error ? meta.error : undefined}
        />
      )}
    </FastField>
  );
};
export default FormikOutlinedField;
