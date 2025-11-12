import * as React from "react";
import { cn } from "../lib/utils.js";

const OutlinedTextField = React.forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  {
    label: string;
    required?: boolean;
    error?: React.ReactNode;
    multiline?: boolean;
    rows?: number;
  } & React.ComponentProps<"input"> & React.ComponentProps<"textarea">
>(({ label, className, required, error, multiline, rows, ...props }, ref) => {
  const [isFocused, setIsFocused] = React.useState(false);

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setIsFocused(true);
    props.onFocus?.(e as any);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setIsFocused(false);
    props.onBlur?.(e as any);
  };

  const isLabelFloating =
    isFocused || (props.value?.toString().length ?? 0) > 0;

  const commonClasses = cn(
    "peer w-full rounded-md border bg-transparent text-sm outline-none py-2 px-2",
    isLabelFloating ? "border-gray-300" : "border-gray-300",
    isFocused && "border-gray-400",
    error,
    "disabled:cursor-not-allowed disabled:opacity-50",
    className
  );

  return (
    <div className="relative w-full">
      {multiline ? (
        <textarea
          ref={ref as React.Ref<HTMLTextAreaElement>}
          id={props.id}
          value={props.value ?? ""}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={(e) => props.onChange?.(e)}
          rows={rows ?? 3}
          className={commonClasses}
          placeholder=" "
          {...props}
        />
      ) : (
        <input
          ref={ref as React.Ref<HTMLInputElement>}
          id={props.id}
          value={props.value ?? ""}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={(e) => props.onChange?.(e)}
          className={commonClasses}
          placeholder=" "
          {...props}
        />
      )}

      {/* Floating label */}
      <label
        htmlFor={props.id}
        className={cn(
          "absolute left-2 px-1 transition-all duration-200 pointer-events-none",
          isLabelFloating
            ? "-top-2 text-xs text-gray-700 scale-95 bg-white"
            : "top-2 text-gray-400 text-sm scale-100 bg-transparent"
        )}
      >
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </label>

      {/* Error message */}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
});

OutlinedTextField.displayName = "OutlinedTextField";
export { OutlinedTextField };
