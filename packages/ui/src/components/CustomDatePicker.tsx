import * as React from "react";
import { cn } from "../lib/utils.js"; // Adjust this import path as needed

interface CustomDatePickerProps {
  id?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label: string;
  className?: string;
  min?: string;
  max?: string;
  name?: string;
  disabled?: boolean;
}

export const CustomDatePicker = React.forwardRef<HTMLInputElement, CustomDatePickerProps>(
  (
    { value, onChange, label, className, min, max, name, disabled },
    forwardedRef
  ) => {
    const [isFocused, setIsFocused] = React.useState(false);
    const internalRef = React.useRef<HTMLInputElement>(null);

    const isLabelFloating = isFocused || !!value;
    function formatDateToDDMMYYYY(dateString: string): string {
      const [year, month, day] = dateString.split("-");
      if (!year || !month || !day) return dateString;
      return `${day}-${month}-${year}`;
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const syntheticEvent = {
        target: {
          name: name || "",
          value: e.target.value,
        },
      } as React.ChangeEvent<HTMLInputElement>;

      onChange(syntheticEvent);
    };

    const handleContainerClick = () => {
      if (!disabled) {
        internalRef.current?.showPicker?.();
        internalRef.current?.focus();
      }
    };
    React.useImperativeHandle(forwardedRef, () => internalRef.current!, []);

    return (
      <div
        onClick={handleContainerClick}
        className={cn(
          "relative w-full cursor-pointer",
          disabled && "opacity-50 cursor-not-allowed"
        )}
      >
        <input
          type="date"
          ref={internalRef}
          value={value || ""}
          name={name}
          onChange={handleInputChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          min={min}
          max={max}
          disabled={disabled}
          className="absolute opacity-0 pointer-events-none w-0 h-0"
        />

        <div
          className={cn(
            "peer w-full h-10 rounded-md border border-[#CCCCD6] bg-transparent text-sm text-black outline-none",
            "py-2 px-2 focus-within:border-black",
            className
          )}
        >
          <span className={cn("text-sm", value ? "text-black" : "text-gray-400")}>
            {value ? formatDateToDDMMYYYY(value) : ""}
          </span>

        </div>
        <label
          className={cn(
            "absolute left-2 bg-white px-1 transition-all duration-200 pointer-events-none",
            isLabelFloating
              ? "-top-3 scale-90 text-black-400 text-sm "
              : "top-2 text-sm text-gray-400 scale-100"
          )}
        >
          {label}
        </label>
      </div>
    );
  }
);

CustomDatePicker.displayName = "CustomDatePicker";
export default CustomDatePicker;