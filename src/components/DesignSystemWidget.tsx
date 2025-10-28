import { DesignSystemCard } from "./DesignSystemCard";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { ReactNode } from "react";

interface DesignSystemWidgetProps {
  label: string;
  value: string;
  icon?: ReactNode;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  variant?: "default" | "accent" | "gradient" | "minimal";
  size?: "sm" | "md" | "lg";
}

export function DesignSystemWidget({ 
  label, 
  value,
  icon,
  trend,
  trendValue,
  variant = "default",
  size = "md"
}: DesignSystemWidgetProps) {
  const sizeClasses = {
    sm: { value: "text-2xl", label: "text-xs" },
    md: { value: "text-4xl", label: "text-sm" },
    lg: { value: "text-5xl", label: "text-base" }
  };

  const getTrendIcon = () => {
    if (trend === "up") return <TrendingUp className="w-4 h-4" />;
    if (trend === "down") return <TrendingDown className="w-4 h-4" />;
    if (trend === "neutral") return <Minus className="w-4 h-4" />;
    return null;
  };

  const getTrendColor = () => {
    if (trend === "up") return "text-[hsl(var(--quarks-orange-600))] bg-[hsl(var(--quarks-orange-50))]";
    if (trend === "down") return "text-[hsl(var(--text-error))] bg-[hsl(var(--quarks-error-50))]";
    if (trend === "neutral") return "text-[hsl(var(--text-label))] bg-[hsl(var(--background-secondary))]";
    return "";
  };

  if (variant === "gradient") {
    return (
      <DesignSystemCard variant="gradient" padding="lg">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <p className="text-[hsl(var(--text-on-primary))] opacity-80" style={{ fontSize: '14px', lineHeight: '150%' }}>
              {label}
            </p>
            {icon && <div className="text-[hsl(var(--text-on-primary))] opacity-60">{icon}</div>}
          </div>
          <div className="flex items-end justify-between">
            <h2 className="text-[hsl(var(--text-on-primary))]" style={{ 
              fontSize: size === 'sm' ? '2rem' : size === 'lg' ? '3rem' : '2.5rem',
              lineHeight: '1.2',
              fontWeight: 700
            }}>
              {value}
            </h2>
            {trend && trendValue && (
              <div className="flex items-center gap-1 text-[hsl(var(--text-on-primary))] opacity-90 bg-white/20 px-2 py-1 rounded-md">
                {getTrendIcon()}
                <span style={{ fontSize: '12px', fontWeight: 600 }}>{trendValue}</span>
              </div>
            )}
          </div>
        </div>
      </DesignSystemCard>
    );
  }

  if (variant === "minimal") {
    return (
      <div className="flex flex-col gap-2 p-4">
        <div className="flex items-center gap-2">
          {icon && <div className="text-[hsl(var(--action-primary))]">{icon}</div>}
          <p className="text-label">
            {label}
          </p>
        </div>
        <div className="flex items-end justify-between">
          <h2 className="text-[hsl(var(--text-heading))]" style={{ 
            fontSize: size === 'sm' ? '1.5rem' : size === 'lg' ? '3rem' : '2.25rem',
            lineHeight: '1.2',
            fontWeight: 700
          }}>
            {value}
          </h2>
          {trend && trendValue && (
            <div className={`flex items-center gap-1 ${getTrendColor()} px-2 py-1 rounded-md`}>
              {getTrendIcon()}
              <span style={{ fontSize: '12px', fontWeight: 600 }}>{trendValue}</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (variant === "accent") {
    return (
      <DesignSystemCard variant="bordered" padding="lg" hover>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <p className="text-label mb-3">
              {label}
            </p>
            <h2 className="text-[hsl(var(--text-heading))] mb-2" style={{ 
              fontSize: size === 'sm' ? '1.5rem' : size === 'lg' ? '3rem' : '2.25rem',
              lineHeight: '1.2',
              fontWeight: 700
            }}>
              {value}
            </h2>
            {trend && trendValue && (
              <div className={`inline-flex items-center gap-1 ${getTrendColor()} px-3 py-1.5 rounded-full`}>
                {getTrendIcon()}
                <span style={{ fontSize: '13px', fontWeight: 600 }}>{trendValue}</span>
              </div>
            )}
          </div>
          {icon && (
            <div className="w-14 h-14 bg-[hsl(var(--action-primary))]/10 rounded-md flex items-center justify-center text-[hsl(var(--action-primary))] flex-shrink-0">
              {icon}
            </div>
          )}
        </div>
      </DesignSystemCard>
    );
  }

  // Default variant
  return (
    <DesignSystemCard variant="elevated" padding="lg" hover>
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <p className="text-[hsl(var(--text-label))]" style={{ fontSize: '14px', lineHeight: '150%' }}>
            {label}
          </p>
          {icon && <div className="text-[hsl(var(--action-primary))]">{icon}</div>}
        </div>
        <h2 className="text-[hsl(var(--text-emphasis))]" style={{ 
          fontSize: size === 'sm' ? '1.5rem' : size === 'lg' ? '3rem' : '2.25rem',
          lineHeight: '1.2',
          fontWeight: 700
        }}>
          {value}
        </h2>
        {trend && trendValue && (
          <div className={`flex items-center gap-1 ${getTrendColor()} px-2 py-1 rounded-md self-start`}>
            {getTrendIcon()}
            <span style={{ fontSize: '12px', fontWeight: 600 }}>{trendValue}</span>
          </div>
        )}
      </div>
    </DesignSystemCard>
  );
}


