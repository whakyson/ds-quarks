import { ReactNode, useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

export interface DropdownItem {
  id: string;
  label: string;
  icon?: ReactNode;
  description?: string;
  disabled?: boolean;
  danger?: boolean;
  divider?: boolean;
  onClick?: () => void;
}

interface DesignSystemDropdownProps {
  trigger: ReactNode;
  items: DropdownItem[];
  align?: "left" | "right";
  width?: "auto" | "trigger";
  selectedId?: string;
}

export function DesignSystemDropdown({
  trigger,
  items,
  align = "left",
  width = "auto",
  selectedId,
}: DesignSystemDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const handleItemClick = (item: DropdownItem) => {
    if (item.disabled) return;
    item.onClick?.();
    setIsOpen(false);
  };

  const triggerWidth = width === "trigger" && triggerRef.current 
    ? `${triggerRef.current.offsetWidth}px` 
    : "auto";

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      {/* Trigger */}
      <div
        ref={triggerRef}
        onClick={() => setIsOpen(!isOpen)}
        className="cursor-pointer"
      >
        {trigger}
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className={`
            absolute mt-2 z-50
            ${align === "left" ? "left-0" : "right-0"}
            bg-[hsl(var(--background-primary))]
            border border-[hsl(var(--border-default))]
            rounded-md
            shadow-lg
            overflow-hidden
            animate-in fade-in zoom-in-95 slide-in-from-top-2
            duration-150
          `}
          style={{ 
            minWidth: width === "auto" ? "200px" : triggerWidth,
            width: width === "trigger" ? triggerWidth : "auto",
          }}
        >
          <div className="py-1">
            {items.map((item) => {
              if (item.divider) {
                return (
                  <div
                    key={item.id}
                    className="my-1 h-px bg-[hsl(var(--border-default))]"
                  />
                );
              }

              const isSelected = selectedId === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                  disabled={item.disabled}
                  className={`
                    w-full px-4 py-2.5
                    flex items-center gap-3
                    text-left
                    transition-colors
                    ${item.disabled
                      ? "opacity-50 cursor-not-allowed"
                      : `cursor-pointer ${
                          item.danger
                            ? "hover:bg-[hsl(var(--quarks-error-50))] text-[hsl(var(--text-error))]"
                            : "hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-body))]"
                        }`
                    }
                  `}
                >
                  {/* Icon */}
                  {item.icon && (
                    <span className="w-5 h-5 flex-shrink-0">
                      {item.icon}
                    </span>
                  )}

                  {/* Label & Description */}
                  <div className="flex-1 min-w-0">
                    <div style={{ fontSize: '14px', fontWeight: 500 }}>
                      {item.label}
                    </div>
                    {item.description && (
                      <div className="text-[hsl(var(--text-muted))]" style={{ fontSize: '12px' }}>
                        {item.description}
                      </div>
                    )}
                  </div>

                  {/* Selected Check */}
                  {isSelected && (
                    <Check className="w-4 h-4 text-[hsl(var(--action-primary))] flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// Dropdown Button Variant
interface DropdownButtonProps {
  label: string;
  items: DropdownItem[];
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  align?: "left" | "right";
}

export function DropdownButton({
  label,
  items,
  variant = "outline",
  size = "md",
  align = "left",
}: DropdownButtonProps) {
  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const variantClasses = {
    primary: "bg-[hsl(var(--action-primary))] hover:bg-[hsl(var(--action-primary-hover))] text-[hsl(var(--text-on-primary))]",
    outline: "border border-[hsl(var(--border-default))] hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-emphasis))]",
    ghost: "hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-emphasis))]",
  };

  return (
    <DesignSystemDropdown
      trigger={
        <button
          className={`
            ${sizeClasses[size]}
            ${variantClasses[variant]}
            rounded-full
            flex items-center gap-2
            transition-colors
            font-medium
          `}
        >
          {label}
          <ChevronDown className="w-4 h-4" />
        </button>
      }
      items={items}
      align={align}
    />
  );
}

