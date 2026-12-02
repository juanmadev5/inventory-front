import type { ComponentProps } from 'react';
import { INPUT_CLASS_NAME } from '../styles/classNames';

export interface SelectOption {
  value: string;
  label: string;
}

type OptionSelectProps = ComponentProps<'select'> & {
  options: SelectOption[];
  placeholder: string;
};

/** A `<select>` with a leading empty placeholder option - works with react-hook-form's `register`. */
export function OptionSelect({ options, placeholder, className, ...selectProps }: OptionSelectProps) {
  return (
    <select {...selectProps} className={className ?? INPUT_CLASS_NAME}>
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
