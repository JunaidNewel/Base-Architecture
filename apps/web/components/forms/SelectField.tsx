import React from 'react';
import { FastField, FieldProps } from 'formik';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@workspace/ui/components/select';

type Option = { label: string; value: string };

type Props = {
  name: string;
  placeholder: string;
  options: Option[];
  disabled?: boolean;
  required?: boolean;
};

export const SelectField: React.FC<Props> = ({
  name,
  placeholder,
  options,
  disabled,
  required,
}) => {
  return (
    <FastField name={name}>
      {({ field, form, meta }: FieldProps) => (
        <Select
          value={field.value ?? ''}
          onValueChange={(val) => form.setFieldValue(name, val)}
          disabled={disabled}
        >
          <SelectTrigger
            className="select-trigger"
            placeholder={placeholder}
            selectedValue={field.value}
            required={required}
            error={meta.touched && meta.error ? meta.error : undefined}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {options.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </FastField>
  );
};
export default SelectField;
