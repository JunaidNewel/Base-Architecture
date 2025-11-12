import * as React from "react"

import { cn } from "@workspace/ui/lib/utils"

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm",
          "transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-500",
          "disabled:cursor-not-allowed disabled:opacity-50",

          "file:mr-3 file:rounded-md file:border file:border-gray-300 file:bg-gray-50 file:px- file:text-sm file:font-medium file:text-gray-700 file:hover:bg-gray-100",

          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)

Input.displayName = "Input"

export { Input }