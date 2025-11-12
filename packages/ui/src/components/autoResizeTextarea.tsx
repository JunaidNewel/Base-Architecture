import * as React from "react";
import { cn } from "@workspace/ui/lib/utils";

interface AutoResizeTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  minHeight?: number;
}

const AutoResizeTextarea = React.forwardRef<
  HTMLTextAreaElement,
  AutoResizeTextareaProps
>(({ className, minHeight = 80, ...props }, ref) => {
  const internalRef = React.useRef<HTMLTextAreaElement>(null);

  // Combine forwarded ref and internal ref
  React.useImperativeHandle(ref, () => internalRef.current!);

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const target = e.target;
    target.style.height = "auto"; // reset height
    target.style.height = `${target.scrollHeight}px`; // grow to fit content

    if (props.onChange) props.onChange(e);
  };

  return (
    <textarea
      ref={internalRef}
      {...props}
      onChange={handleInput}
      className={cn(
        "flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm",
        "transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-500",
        "disabled:cursor-not-allowed disabled:opacity-50 resize-none overflow-hidden",
        className
      )}
      style={{ minHeight: `${minHeight}px` }}
    />
  );
});

AutoResizeTextarea.displayName = "AutoResizeTextarea";

export { AutoResizeTextarea };
