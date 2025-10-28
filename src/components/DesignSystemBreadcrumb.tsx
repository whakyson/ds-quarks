import { ReactNode } from "react";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: ReactNode;
  onClick?: () => void;
}

interface DesignSystemBreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: ReactNode;
  showHomeIcon?: boolean;
  maxItems?: number;
  size?: "sm" | "md" | "lg";
}

export function DesignSystemBreadcrumb({
  items,
  separator,
  showHomeIcon = false,
  maxItems,
  size = "md",
}: DesignSystemBreadcrumbProps) {
  const sizeClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  };

  const iconSizes = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  // Collapse items if maxItems is set
  const displayItems = maxItems && items.length > maxItems
    ? [
        items[0],
        { label: "...", href: undefined },
        ...items.slice(-(maxItems - 2)),
      ]
    : items;

  const defaultSeparator = <ChevronRight className={iconSizes[size]} />;

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-2 flex-wrap">
        {displayItems.map((item, index) => {
          const isLast = index === displayItems.length - 1;
          const isEllipsis = item.label === "...";
          const isFirst = index === 0;

          return (
            <li key={index} className="flex items-center gap-2">
              {/* Item */}
              {isEllipsis ? (
                <span
                  className={`
                    ${sizeClasses[size]}
                    text-[hsl(var(--text-muted))]
                    px-2
                  `}
                >
                  ...
                </span>
              ) : isLast ? (
                <span
                  className={`
                    ${sizeClasses[size]}
                    text-[hsl(var(--text-emphasis))]
                    font-medium
                    flex items-center gap-2
                  `}
                  aria-current="page"
                >
                  {isFirst && showHomeIcon && <Home className={iconSizes[size]} />}
                  {item.icon && !showHomeIcon && item.icon}
                  {item.label}
                </span>
              ) : (
                <button
                  onClick={item.onClick}
                  className={`
                    ${sizeClasses[size]}
                    text-[hsl(var(--text-label))]
                    hover:text-[hsl(var(--action-primary))]
                    transition-colors
                    flex items-center gap-2
                  `}
                >
                  {isFirst && showHomeIcon && <Home className={iconSizes[size]} />}
                  {item.icon && !showHomeIcon && item.icon}
                  {item.label}
                </button>
              )}

              {/* Separator */}
              {!isLast && (
                <span className="text-[hsl(var(--text-muted))]" aria-hidden="true">
                  {separator || defaultSeparator}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

