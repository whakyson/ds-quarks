import { forwardRef, TextareaHTMLAttributes } from "react";

interface DesignSystemTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  resize?: "none" | "vertical" | "horizontal" | "both";
}

export const DesignSystemTextarea = forwardRef<HTMLTextAreaElement, DesignSystemTextareaProps>(
  ({ label, error, helperText, fullWidth = false, resize = "vertical", className = "", ...props }, ref) => {
    const resizeClasses = {
      none: "resize-none",
      vertical: "resize-y",
      horizontal: "resize-x",
      both: "resize",
    };

    return (
      <div className={`${fullWidth ? "w-full" : ""}`}>
        {label && (
          <label className="block mb-2 text-[hsl(var(--text-body))] text-sm font-medium">
            {label}
            {props.required && <span className="text-[hsl(var(--text-error))] ml-1">*</span>}
          </label>
        )}

        <textarea
          ref={ref}
          className={`
            px-3 py-2.5
            rounded-md
            border
            ${error
              ? "border-[hsl(var(--quarks-error-500))] focus:border-[hsl(var(--quarks-error-500))] focus:ring-1 focus:ring-[hsl(var(--quarks-error-500))]"
              : "border-[hsl(var(--border-default))] focus:border-[hsl(var(--border-active))] focus:ring-1 focus:ring-[hsl(var(--border-active))]"
            }
            bg-[hsl(var(--background-primary))]
            text-[hsl(var(--text-body))]
            placeholder:text-[hsl(var(--text-placeholder))]
            focus:outline-none
            transition-all duration-200
            disabled:opacity-50
            disabled:cursor-not-allowed
            disabled:bg-[hsl(var(--background-secondary))]
            ${resizeClasses[resize]}
            ${fullWidth ? "w-full" : ""}
            ${className}
          `}
          style={{ minHeight: '120px' }}
          {...props}
        />

        {error && (
          <p className="mt-1.5 text-[hsl(var(--text-error))] text-xs">
            {error}
          </p>
        )}

        {helperText && !error && (
          <p className="mt-1.5 text-[hsl(var(--text-label))] text-xs">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

DesignSystemTextarea.displayName = "DesignSystemTextarea";
