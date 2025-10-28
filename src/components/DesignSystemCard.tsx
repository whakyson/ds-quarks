import { ReactNode } from "react";

interface DesignSystemCardProps {
  variant?: "default" | "outlined" | "elevated";
  padding?: "sm" | "md" | "lg" | "none";
  hover?: boolean;
  children: React.ReactNode;
  icon?: ReactNode;
  title?: string;
  description?: string;
  onClick?: () => void;
  className?: string;
}

export function DesignSystemCard({ 
  variant = "default", 
  padding = "md",
  hover = false,
  children,
  icon,
  title,
  description,
  onClick,
  className = ""
}: DesignSystemCardProps) {
  const paddingClasses = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8"
  };

  const variantClasses = {
    default: `bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))]`,
    outlined: `bg-transparent border border-[hsl(var(--border-default))]`,
    elevated: `bg-[hsl(var(--background-primary))] shadow-lg`
  };

  const hoverClasses = hover 
    ? "transition-all duration-200 hover:shadow-lg cursor-pointer hover:border-[hsl(var(--border-active))]" 
    : "";

  return (
    <div 
      onClick={onClick}
      className={`
        ${variantClasses[variant]} 
        ${paddingClasses[padding]}
        ${hoverClasses}
        rounded-md
        transition-all duration-200
        ${className}
      `}
    >
      {(icon || title || description) && (
        <div className="mb-4">
          {icon && (
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-md mb-3 bg-[hsl(var(--background-secondary))]">
              {icon}
            </div>
          )}
          {title && (
            <h3 className="text-h4 mb-1">
              {title}
            </h3>
          )}
          {description && (
            <p className="text-body-sm text-[hsl(var(--text-caption))]">
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
