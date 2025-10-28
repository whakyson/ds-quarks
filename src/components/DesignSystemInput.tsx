import { ReactNode } from "react";

interface DesignSystemInputProps {
  label?: string;
  placeholder?: string;
  type?: "text" | "email" | "password" | "number" | "tel";
  icon?: ReactNode;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  className?: string;
}

export function DesignSystemInput({ 
  label,
  placeholder,
  type = "text",
  icon,
  leftIcon,
  rightIcon,
  error,
  helperText,
  disabled = false,
  fullWidth = false,
  value,
  onChange,
  required = false,
  className = ""
}: DesignSystemInputProps) {
  const iconElement = leftIcon || icon;
  
  return (
    <div className={`${fullWidth ? 'w-full' : ''} ${className}`}>
      {label && (
        <label className="block mb-2 text-[hsl(var(--text-body))] text-sm font-medium">
          {label}
          {required && <span className="text-[hsl(var(--text-error))] ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        {iconElement && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--text-label))]">
            {iconElement}
          </div>
        )}
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[hsl(var(--text-label))]">
            {rightIcon}
          </div>
        )}
        <input
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          value={value}
          onChange={onChange}
          required={required}
          className={`
            h-12 px-3 ${iconElement ? 'pl-10' : ''} ${rightIcon ? 'pr-10' : ''}
            w-full
            rounded-md
            border ${error ? 'border-[hsl(var(--quarks-error-500))]' : 'border-[hsl(var(--border-default))]'}
            bg-[hsl(var(--background-primary))]
            text-[hsl(var(--text-body))]
            placeholder:text-[hsl(var(--text-placeholder))]
            focus:outline-none focus:border-[hsl(var(--border-active))] focus:ring-1 focus:ring-[hsl(var(--border-active))]
            disabled:bg-[hsl(var(--background-secondary))] disabled:cursor-not-allowed
            transition-all duration-200
          `}
        />
      </div>
      {error && (
        <p className="mt-1 text-[hsl(var(--text-error))]" style={{ fontSize: '13px' }}>
          {error}
        </p>
      )}
      {helperText && !error && (
        <p className="mt-1 text-[hsl(var(--text-label))]" style={{ fontSize: '13px' }}>
          {helperText}
        </p>
      )}
    </div>
  );
}
