"use client";

import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef, type Ref } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  as?: "input" | "textarea";
  rows?: number;
  maxLength?: number;
}

const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>(
  ({ className, label, error, helperText, as = "input", rows, maxLength, ...props }, ref) => {
    const inputId = label?.toLowerCase().replace(/\s+/g, "-") || undefined;

    if (as === "textarea") {
      const textAreaRef = ref as Ref<HTMLTextAreaElement>;
      return (
        <div className="w-full">
          {label && (
            <label htmlFor={inputId} className="block text-sm font-medium text-[#333] mb-1.5">
              {label}
            </label>
          )}
          <textarea
            ref={textAreaRef}
            id={inputId}
            rows={rows}
            maxLength={maxLength}
            className={cn(
              "w-full px-4 py-2.5 border rounded-lg bg-white text-[#333] placeholder:text-[#999]",
              "focus:outline-none focus:ring-2 focus:ring-[#9b2c2c] focus:border-transparent",
              "transition-all duration-200 resize-none",
              error ? "border-[#ef4444] focus:ring-[#ef4444]" : "border-[#ddd] hover:border-[#ccc]",
              "disabled:bg-[#f5f5f5] disabled:cursor-not-allowed",
              className
            )}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
            {...props as TextareaHTMLAttributes<HTMLTextAreaElement>}
          />
          {error && (
            <p id={`${inputId}-error`} className="mt-1.5 text-sm text-[#ef4444]" role="alert">
              {error}
            </p>
          )}
          {helperText && !error && (
            <p id={`${inputId}-helper`} className="mt-1.5 text-sm text-[#999]">
              {helperText}
            </p>
          )}
        </div>
      );
    }

    const inputRef = ref as Ref<HTMLInputElement>;
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-[#333] mb-1.5">
            {label}
          </label>
        )}
        <input
          ref={inputRef}
          id={inputId}
          className={cn(
            "w-full px-4 py-2.5 border rounded-lg bg-white text-[#333] placeholder:text-[#999]",
            "focus:outline-none focus:ring-2 focus:ring-[#9b2c2c] focus:border-transparent",
            "transition-all duration-200",
            error ? "border-[#ef4444] focus:ring-[#ef4444]" : "border-[#ddd] hover:border-[#ccc]",
            "disabled:bg-[#f5f5f5] disabled:cursor-not-allowed",
            className
          )}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="mt-1.5 text-sm text-[#ef4444]" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${inputId}-helper`} className="mt-1.5 text-sm text-[#999]">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };