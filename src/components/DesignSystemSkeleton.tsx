import { ReactNode } from "react";

interface DesignSystemSkeletonProps {
  variant?: "text" | "circular" | "rectangular" | "rounded";
  width?: string | number;
  height?: string | number;
  className?: string;
  animation?: "pulse" | "wave" | "none";
}

export function DesignSystemSkeleton({
  variant = "rectangular",
  width,
  height,
  className = "",
  animation = "pulse",
}: DesignSystemSkeletonProps) {
  const variantClasses = {
    text: "rounded h-4",
    circular: "rounded-full",
    rectangular: "rounded-md",
    rounded: "rounded-md",
  };

  const animationClasses = {
    pulse: "animate-pulse",
    wave: "animate-shimmer bg-gradient-to-r from-[hsl(var(--background-secondary))] via-[hsl(var(--background-tertiary))] to-[hsl(var(--background-secondary))] bg-[length:200%_100%]",
    none: "",
  };

  const style: React.CSSProperties = {
    width: width || (variant === "text" ? "100%" : undefined),
    height: height || (variant === "circular" ? width : undefined),
  };

  return (
    <div
      className={`
        bg-[hsl(var(--background-secondary))]
        ${variantClasses[variant]}
        ${animationClasses[animation]}
        ${className}
      `}
      style={style}
    />
  );
}

// Skeleton presets comuns
export function SkeletonText({ lines = 3, width = "100%" }: { lines?: number; width?: string }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <DesignSystemSkeleton
          key={i}
          variant="text"
          width={i === lines - 1 ? "70%" : width}
        />
      ))}
    </div>
  );
}

export function SkeletonAvatar({ size = 40 }: { size?: number }) {
  return <DesignSystemSkeleton variant="circular" width={size} height={size} />;
}

export function SkeletonCard() {
  return (
    <div className="p-6 bg-[hsl(var(--background-primary))] rounded-md border border-[hsl(var(--border-default))]">
      <div className="flex items-start gap-4">
        <SkeletonAvatar size={48} />
        <div className="flex-1">
          <DesignSystemSkeleton variant="text" width="40%" className="mb-2" />
          <DesignSystemSkeleton variant="text" width="60%" />
        </div>
      </div>
      <div className="mt-4">
        <SkeletonText lines={3} />
      </div>
    </div>
  );
}

export function SkeletonTable({ rows = 5, columns = 4 }: { rows?: number; columns?: number }) {
  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
        {Array.from({ length: columns }).map((_, i) => (
          <DesignSystemSkeleton key={i} variant="text" width="80%" />
        ))}
      </div>

      {/* Rows */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div
          key={rowIndex}
          className="grid gap-4"
          style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
        >
          {Array.from({ length: columns }).map((_, colIndex) => (
            <DesignSystemSkeleton key={colIndex} variant="text" width="90%" />
          ))}
        </div>
      ))}
    </div>
  );
}

export function SkeletonButton({ width = 100 }: { width?: number }) {
  return <DesignSystemSkeleton variant="rounded" width={width} height={40} />;
}

export function SkeletonImage({ width = "100%", height = 200 }: { width?: string | number; height?: number }) {
  return <DesignSystemSkeleton variant="rounded" width={width} height={height} />;
}

// Wrapper com loading state
interface SkeletonWrapperProps {
  loading: boolean;
  skeleton: ReactNode;
  children: ReactNode;
}

export function SkeletonWrapper({ loading, skeleton, children }: SkeletonWrapperProps) {
  return loading ? <>{skeleton}</> : <>{children}</>;
}
