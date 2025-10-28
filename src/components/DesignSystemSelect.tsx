import { ReactNode, useState } from "react";
import { ChevronDown } from "lucide-react";

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface DesignSystemSelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  required?: boolean;
  className?: string;
}

export function DesignSystemSelect({ 
  options,
  value,
  onChange,
  placeholder = "Selecione uma opção",
  label,
  error,
  helperText,
  disabled = false,
  fullWidth = false,
  icon,
  required = false,
  className = ""
}: DesignSystemSelectProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find(opt => opt.value === value);

  const handleSelect = (optionValue: string) => {
    onChange?.(optionValue);
    setIsOpen(false);
  };

  return (
    <div className={`${fullWidth ? 'w-full' : ''} relative ${className}`}>
      {label && (
        <label className="block mb-2 text-[hsl(var(--text-body))] text-sm font-medium">
          {label}
          {required && <span className="text-[hsl(var(--text-error))] ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[hsl(var(--text-label))] pointer-events-none z-10">
            {icon}
          </div>
        )}

        <button
          type="button"
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={`
            h-12 px-3 ${icon ? 'pl-10' : ''}
            w-full
            rounded-md
            border ${error ? 'border-[hsl(var(--quarks-error-500))]' : 'border-[hsl(var(--border-default))]'}
            bg-[hsl(var(--background-primary))]
            text-[hsl(var(--text-body))]
            focus:outline-none focus:border-[hsl(var(--border-active))] focus:ring-1 focus:ring-[hsl(var(--border-active))]
            disabled:bg-[hsl(var(--background-secondary))] disabled:cursor-not-allowed
            transition-all duration-200
            flex items-center justify-between gap-2
            text-left
          `}
        >
          <span className={selectedOption ? '' : 'text-[hsl(var(--text-label))]'}>
            {selectedOption?.label || placeholder}
          </span>
          <ChevronDown 
            className={`w-5 h-5 text-[hsl(var(--text-label))] transition-transform ${isOpen ? 'rotate-180' : ''}`} 
          />
        </button>

        {isOpen && !disabled && (
          <>
            {/* Overlay para fechar ao clicar fora */}
            <div 
              className="fixed inset-0 z-20"
              onClick={() => setIsOpen(false)}
            />

            {/* Dropdown Menu */}
            <div className="absolute z-30 w-full mt-1 bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] rounded-md shadow-lg max-h-60 overflow-y-auto">
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => !option.disabled && handleSelect(option.value)}
                  disabled={option.disabled}
                  className={`
                    w-full px-3 py-2.5 text-left text-sm
                    ${value === option.value 
                      ? 'bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-body))] font-medium' 
                      : 'text-[hsl(var(--text-body))] hover:bg-[hsl(var(--background-secondary))]'
                    }
                    ${option.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                    transition-colors duration-150
                    first:rounded-t-lg last:rounded-b-lg
                  `}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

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
