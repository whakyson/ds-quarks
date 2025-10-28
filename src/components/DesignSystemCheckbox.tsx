import { ReactNode } from "react";
import { Check } from "lucide-react";

interface DesignSystemCheckboxProps {
  label?: string;
  description?: string;
  checked?: boolean;
  disabled?: boolean;
  error?: string;
  onChange?: (checked: boolean) => void;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function DesignSystemCheckbox({ 
  label,
  description,
  checked = false,
  disabled = false,
  error,
  onChange,
  size = "md",
  className = ""
}: DesignSystemCheckboxProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6"
  };

  const iconSizeClasses = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5"
  };

  return (
    <div className={`flex items-start gap-3 ${className}`}>
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange?.(!checked)}
        className={`
          ${sizeClasses[size]}
          ${checked 
            ? 'bg-[hsl(var(--action-primary))] border-[hsl(var(--action-primary))]' 
            : 'bg-[hsl(var(--background-primary))] border-[hsl(var(--border-default))]'
          }
          ${error ? 'border-[hsl(var(--quarks-error-500))]' : ''}
          ${disabled 
            ? 'opacity-50 cursor-not-allowed' 
            : 'cursor-pointer hover:border-[hsl(var(--border-active))]'
          }
          border-2
          rounded-md
          flex items-center justify-center
          transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-[hsl(var(--border-active))] focus:ring-offset-1
          flex-shrink-0
        `}
      >
        {checked && (
          <Check 
            className={`${iconSizeClasses[size]} text-[hsl(var(--text-on-primary))]`} 
            strokeWidth={3}
          />
        )}
      </button>

      {(label || description) && (
        <div className="flex-1 pt-0.5">
          {label && (
            <label 
              className={`
                block text-[hsl(var(--text-body))] cursor-pointer text-sm font-medium
                ${disabled ? 'opacity-50' : ''}
              `}
              onClick={() => !disabled && onChange?.(!checked)}
            >
              {label}
            </label>
          )}
          {description && (
            <p 
              className={`text-[hsl(var(--text-label))] mt-1 text-xs leading-relaxed ${disabled ? 'opacity-50' : ''}`}
            >
              {description}
            </p>
          )}
          {error && (
            <p className="text-[hsl(var(--text-error))] mt-1 text-xs">
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
