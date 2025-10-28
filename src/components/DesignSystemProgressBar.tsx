interface DesignSystemProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showPercentage?: boolean;
  variant?: "default" | "accent" | "success" | "gradient";
  size?: "sm" | "md" | "lg";
}

export function DesignSystemProgressBar({ 
  value,
  max = 100,
  label,
  showPercentage = true,
  variant = "default",
  size = "md"
}: DesignSystemProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  const sizeClasses = {
    sm: "h-2",
    md: "h-3",
    lg: "h-4"
  };

  const variantClasses = {
    default: "bg-[hsl(var(--action-primary))]",
    accent: "bg-gradient-to-r from-[hsl(var(--action-primary))] to-[hsl(var(--quarks-orange-400))]",
    success: "bg-[hsl(var(--quarks-orange-600))]",
    gradient: "bg-gradient-to-r from-[hsl(var(--action-primary))] via-[hsl(var(--quarks-orange-400))] to-[hsl(var(--quarks-orange-300))]"
  };

  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-2">
          {label && (
            <span className="text-[hsl(var(--text-body))]" style={{ fontSize: '14px', fontWeight: 500 }}>
              {label}
            </span>
          )}
          {showPercentage && (
            <span className="text-[hsl(var(--text-label))]" style={{ fontSize: '13px', fontWeight: 600 }}>
              {percentage.toFixed(0)}%
            </span>
          )}
        </div>
      )}
      <div className={`w-full ${sizeClasses[size]} bg-[hsl(var(--background-secondary))] rounded-full overflow-hidden`}>
        <div 
          className={`${sizeClasses[size]} ${variantClasses[variant]} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
