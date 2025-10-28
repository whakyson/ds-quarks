import { ReactNode } from "react";

interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

interface DesignSystemRadioProps {
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  error?: string;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  orientation?: "vertical" | "horizontal";
  className?: string;
}

export function DesignSystemRadio({ 
  options,
  value,
  onChange,
  label,
  error,
  disabled = false,
  size = "md",
  orientation = "vertical",
  className = ""
}: DesignSystemRadioProps) {
  const sizeClasses = {
    sm: { outer: "w-4 h-4", inner: "w-2 h-2" },
    md: { outer: "w-5 h-5", inner: "w-2.5 h-2.5" },
    lg: { outer: "w-6 h-6", inner: "w-3 h-3" }
  };

  const currentSize = sizeClasses[size];

  return (
    <div className={className}>
      {label && (
        <label className="block mb-3 text-[hsl(var(--text-body))] text-sm font-medium">
          {label}
        </label>
      )}

      <div className={`
        flex gap-4
        ${orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap'}
      `}>
        {options.map((option) => {
          const isChecked = value === option.value;
          const isDisabled = disabled || option.disabled;

          return (
            <div key={option.value} className="flex items-start gap-3">
              <button
                type="button"
                role="radio"
                aria-checked={isChecked}
                disabled={isDisabled}
                onClick={() => !isDisabled && onChange?.(option.value)}
                className={`
                  ${currentSize.outer}
                  ${isChecked
                    ? 'border-[hsl(var(--action-primary))]'
                    : 'border-[hsl(var(--border-default))]'
                  }
                  ${error ? 'border-[hsl(var(--quarks-error-500))]' : ''}
                  ${isDisabled 
                    ? 'opacity-50 cursor-not-allowed' 
                    : 'cursor-pointer hover:border-[hsl(var(--border-active))]'
                  }
                  border-2
                  rounded-full
                  flex items-center justify-center
                  bg-[hsl(var(--background-primary))]
                  transition-all duration-200
                  focus:outline-none focus:ring-2 focus:ring-[hsl(var(--border-active))] focus:ring-offset-1
                  flex-shrink-0
                `}
              >
                {isChecked && (
                  <div 
                    className={`${currentSize.inner} bg-[hsl(var(--action-primary))] rounded-full`}
                  />
                )}
              </button>

              <div className="flex-1 pt-0.5">
                <label 
                  className={`
                    block text-[hsl(var(--text-body))] cursor-pointer text-sm font-medium
                    ${isDisabled ? 'opacity-50' : ''}
                  `}
                  onClick={() => !isDisabled && onChange?.(option.value)}
                >
                  {option.label}
                </label>
                {option.description && (
                  <p 
                    className={`text-[hsl(var(--text-label))] mt-1 text-xs leading-relaxed ${isDisabled ? 'opacity-50' : ''}`}
                  >
                    {option.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {error && (
        <p className="mt-2 text-[hsl(var(--text-error))] text-xs">
          {error}
        </p>
      )}
    </div>
  );
}
