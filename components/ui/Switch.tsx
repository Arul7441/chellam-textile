"use client";

import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface SwitchProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, label, description, disabled, id, ...props }, ref) => {
    const switchId = id || `switch-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <label className={cn("flex items-center cursor-pointer", className)}>
        <span className="relative inline-flex h-6 w-11 flex-shrink-0 items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b2c2c] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          role="switch"
          aria-checked={props.checked}
          aria-disabled={disabled}
        >
          <input
            type="checkbox"
            ref={ref}
            id={switchId}
            className="sr-only peer"
            disabled={disabled}
            {...props}
          />
          <span
            className={cn(
              "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition-transform",
              props.checked ? "translate-x-5" : "translate-x-0"
            )}
          />
        </span>
        {(label || description) && (
          <div className="ml-3 text-sm">
            {label && <span className="font-medium text-[#333]">{label}</span>}
            {description && <span className="text-[#666] block mt-0.5">{description}</span>}
          </div>
        )}
      </label>
    );
  }
);

Switch.displayName = "Switch";