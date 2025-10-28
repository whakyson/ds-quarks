interface DesignSystemBadgeProps {
  variant?: "default" | "primary" | "success" | "warning" | "error" | "info" | "neutral";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
}

export function DesignSystemBadge({ 
  variant = "default", 
  size = "md",
  className = "",
  children 
}: DesignSystemBadgeProps) {
  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-sm",
    lg: "px-3 py-1.5 text-sm"
  };

  const variantClasses = {
    default: "bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-body))] border border-[hsl(var(--border-default))]",
    primary: "bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))]",
    success: "bg-[hsl(var(--quarks-orange-100))] dark:bg-[hsl(var(--quarks-orange-900)/0.3)] text-[hsl(var(--quarks-orange-700))] dark:text-[hsl(var(--quarks-orange-400))] border border-[hsl(var(--quarks-orange-200))] dark:border-[hsl(var(--quarks-orange-700))]",
    warning: "bg-[hsl(var(--quarks-orange-100))] dark:bg-[hsl(var(--quarks-orange-900)/0.3)] text-[hsl(var(--quarks-orange-700))] dark:text-[hsl(var(--quarks-orange-400))] border border-[hsl(var(--quarks-orange-200))] dark:border-[hsl(var(--quarks-orange-700))]",
    error: "bg-[hsl(var(--quarks-error-50))] dark:bg-[hsl(var(--quarks-error-700)/0.3)] text-[hsl(var(--text-error))] dark:text-[hsl(var(--quarks-error-500))] border border-[hsl(var(--quarks-error-500))] dark:border-[hsl(var(--quarks-error-700))]",
    info: "bg-[hsl(var(--quarks-neutral-100))] dark:bg-[hsl(var(--quarks-neutral-900)/0.3)] text-[hsl(var(--quarks-neutral-700))] dark:text-[hsl(var(--quarks-neutral-400))] border border-[hsl(var(--quarks-neutral-200))] dark:border-[hsl(var(--quarks-neutral-700))]",
    neutral: "bg-[hsl(var(--background-tertiary))] text-[hsl(var(--text-label))] border border-[hsl(var(--border-default))]"
  };

  return (
    <span className={`
      ${sizeClasses[size]} 
      ${variantClasses[variant]}
      inline-flex items-center justify-center gap-1
      rounded-md
      font-medium
      transition-all duration-200
      ${className}
    `}>
      {children}
    </span>
  );
}
