import { ReactNode } from "react";

interface DesignSystemButtonProps {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  leftIcon?: ReactNode;  // Adicionar suporte direto
  rightIcon?: ReactNode; // Adicionar suporte direto
  disabled?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  children: React.ReactNode;
}

export function DesignSystemButton({ 
  variant = "primary", 
  size = "md",
  icon,
  iconPosition = "left",
  leftIcon,
  rightIcon,
  disabled = false,
  fullWidth = false,
  onClick,
  type = "button",
  className = "",
  children 
}: DesignSystemButtonProps) {
  const sizeClasses = {
    sm: "h-8 px-3 text-sm",
    md: "h-10 px-4 text-base",
    lg: "h-12 px-6 text-lg"
  };

  const variantClasses = {
    primary: `bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] 
              hover:bg-[hsl(var(--action-primary-hover))] active:bg-[hsl(var(--action-primary-active))]
              disabled:opacity-50 disabled:cursor-not-allowed
              shadow-sm hover:shadow-md`,
    secondary: `bg-[hsl(var(--action-secondary))] text-[hsl(var(--text-body))] 
                hover:bg-[hsl(var(--action-secondary-hover))] active:bg-[hsl(var(--action-secondary-active))]
                disabled:opacity-50 disabled:cursor-not-allowed
                border border-[hsl(var(--border-default))]`,
    outline: `bg-transparent text-[hsl(var(--text-body))] border border-[hsl(var(--border-default))]
              hover:bg-[hsl(var(--background-secondary))] active:bg-[hsl(var(--background-tertiary))]
              disabled:opacity-50 disabled:cursor-not-allowed`,
    ghost: `bg-transparent text-[hsl(var(--text-body))] 
            hover:bg-[hsl(var(--background-secondary))] active:bg-[hsl(var(--background-tertiary))]
            disabled:opacity-50 disabled:cursor-not-allowed`
  };

  // Suporte para ambos os formatos de ícones
  const leftIconElement = leftIcon || (icon && iconPosition === "left" ? icon : null);
  const rightIconElement = rightIcon || (icon && iconPosition === "right" ? icon : null);

  return (
    <button 
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${sizeClasses[size]} 
        ${variantClasses[variant]} 
        ${fullWidth ? 'w-full' : ''}
        rounded-full
        flex items-center gap-2 justify-center
        font-medium
        focus:outline-none focus:ring-2 focus:ring-[hsl(var(--border-active))] focus:ring-offset-1
        transition-all duration-200
        ${className}
      `}
    >
      {leftIconElement && <span className="flex-shrink-0">{leftIconElement}</span>}
      <span>{children}</span>
      {rightIconElement && <span className="flex-shrink-0">{rightIconElement}</span>}
    </button>
  );
}
