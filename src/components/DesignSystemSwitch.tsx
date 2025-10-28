interface DesignSystemSwitchProps {
  label?: string;
  description?: string;
  checked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  size?: "sm" | "md" | "lg";
}

export function DesignSystemSwitch({ 
  label,
  description,
  checked = false,
  disabled = false,
  onChange,
  size = "md"
}: DesignSystemSwitchProps) {
  const sizeClasses = {
    sm: { track: "w-9 h-5", thumb: "w-4 h-4", translate: "translate-x-4" },
    md: { track: "w-11 h-6", thumb: "w-5 h-5", translate: "translate-x-5" },
    lg: { track: "w-14 h-7", thumb: "w-6 h-6", translate: "translate-x-7" }
  };

  const currentSize = sizeClasses[size];

  return (
    <div className="flex items-start gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange?.(!checked)}
        className={`
          ${currentSize.track}
          ${checked 
            ? 'bg-[hsl(var(--action-primary))]' 
            : 'bg-[hsl(var(--background-secondary))]'
          }
          ${disabled 
            ? 'opacity-50 cursor-not-allowed' 
            : 'cursor-pointer hover:shadow-md'
          }
          relative
          rounded-full
          border-2
          ${checked ? 'border-[hsl(var(--action-primary))]' : 'border-[hsl(var(--border-default))]'}
          transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-[hsl(var(--action-primary))] focus:ring-offset-2
          flex-shrink-0
        `}
      >
        <span
          className={`
            ${currentSize.thumb}
            ${checked ? currentSize.translate : 'translate-x-0'}
            absolute top-0.5 left-0.5
            bg-white
            rounded-full
            shadow-md
            transition-transform duration-200
          `}
        />
      </button>

      {(label || description) && (
        <div className="flex-1 pt-0.5">
          {label && (
            <label 
              className={`
                block text-[hsl(var(--text-emphasis))] cursor-pointer
                ${disabled ? 'opacity-50' : ''}
              `}
              style={{ fontSize: size === 'sm' ? '14px' : size === 'lg' ? '16px' : '15px', fontWeight: 500 }}
              onClick={() => !disabled && onChange?.(!checked)}
            >
              {label}
            </label>
          )}
          {description && (
            <p 
              className={`text-[hsl(var(--text-label))] mt-1 ${disabled ? 'opacity-50' : ''}`}
              style={{ fontSize: '13px', lineHeight: '150%' }}
            >
              {description}
            </p>
          )}
        </div>
      )}
    </div>
  );
}


