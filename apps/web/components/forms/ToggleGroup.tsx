import React from 'react';

type ToggleGroupProps<T extends string> = {
  options: readonly T[];
  value: T | '';
  onChange: (val: T) => void;
  getClassName?: (active: boolean) => string;
};

export function ToggleGroup<T extends string>({
  options,
  value,
  onChange,
  getClassName = (active) => `toggle-btn ${active ? 'toggle-btn-active' : 'toggle-btn-inactive'}`,
}: ToggleGroupProps<T>) {
  return (
    <div className="toggle-group">
      {options.map((opt) => {
        const active = value === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={getClassName(active)}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
export default ToggleGroup;
