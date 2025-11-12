'use client';

import React from "react";
import { Button } from "@workspace/ui/components/button";

interface LoaderButtonProps {
  children: React.ReactNode;
  isLoading?: boolean;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  loaderSize?: number;
  /** extra classes to apply only when loading (e.g. border) */
  loadingClassName?: string;
  varient?:string
}

const LoaderButton: React.FC<LoaderButtonProps> = ({
  children,
  isLoading = false,
  onClick,
  className = "",
  type = "button",
  loaderSize = 18,
  loadingClassName = "border border-gray-200",
  varient = ''
}) => {
  return (
    <Button
      onClick={onClick}
      type={type}
      disabled={isLoading}
      varient={varient}
      className={`relative inline-flex items-center justify-center gap-2 px-8 py-2.5 rounded-lg ${className} ${isLoading ? loadingClassName : ""}`}
      // force white bg while loading, overrides any bg class
      style={isLoading ? { backgroundColor: "#ffffff", color: "#111827" } : undefined}
    >
      {/* keep original width so the button doesn't shrink */}
      <span className={isLoading ? "opacity-0" : "opacity-100"}>{children}</span>

      {isLoading && (
        <span className="absolute inset-0 grid place-items-center">
          <div
            className="loader"
            style={{ width: loaderSize, aspectRatio: "1 / 1" }}
          />
        </span>
      )}
    </Button>
  );
};

export default LoaderButton;
