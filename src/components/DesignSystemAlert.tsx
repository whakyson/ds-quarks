import { ReactNode } from "react";
import { CheckCircle2, AlertCircle, Info, XCircle, X } from "lucide-react";

interface DesignSystemAlertProps {
  variant?: "info" | "success" | "warning" | "error";
  title?: string;
  children: ReactNode;
  icon?: ReactNode;
  onClose?: () => void;
  className?: string;
}

export function DesignSystemAlert({
  variant = "info",
  title,
  children,
  icon,
  onClose,
  className = "",
}: DesignSystemAlertProps) {
  const variants = {
    info: {
      bg: "bg-[hsl(var(--quarks-neutral-100))] dark:bg-[hsl(var(--quarks-neutral-900))]",
      border: "border-[hsl(var(--quarks-neutral-300))] dark:border-[hsl(var(--quarks-neutral-700))]",
      text: "text-[hsl(var(--quarks-neutral-800))] dark:text-[hsl(var(--quarks-neutral-100))]",
      iconColor: "text-[hsl(var(--quarks-neutral-600))] dark:text-[hsl(var(--quarks-neutral-400))]",
      defaultIcon: <Info className="w-5 h-5" />,
    },
    success: {
      bg: "bg-[hsl(var(--quarks-orange-50))] dark:bg-[hsl(var(--quarks-orange-900)/0.3)]",
      border: "border-[hsl(var(--quarks-orange-300))] dark:border-[hsl(var(--quarks-orange-700))]",
      text: "text-[hsl(var(--quarks-orange-900))] dark:text-[hsl(var(--quarks-orange-100))]",
      iconColor: "text-[hsl(var(--quarks-orange-600))] dark:text-[hsl(var(--quarks-orange-400))]",
      defaultIcon: <CheckCircle2 className="w-5 h-5" />,
    },
    warning: {
      bg: "bg-[hsl(var(--quarks-orange-50))] dark:bg-[hsl(var(--quarks-orange-900)/0.3)]",
      border: "border-[hsl(var(--quarks-orange-300))] dark:border-[hsl(var(--quarks-orange-700))]",
      text: "text-[hsl(var(--quarks-orange-900))] dark:text-[hsl(var(--quarks-orange-100))]",
      iconColor: "text-[hsl(var(--quarks-orange-600))] dark:text-[hsl(var(--quarks-orange-400))]",
      defaultIcon: <AlertCircle className="w-5 h-5" />,
    },
    error: {
      bg: "bg-[hsl(var(--quarks-error-50))] dark:bg-[hsl(var(--quarks-error-700)/0.3)]",
      border: "border-[hsl(var(--quarks-error-500))] dark:border-[hsl(var(--quarks-error-700))]",
      text: "text-[hsl(var(--text-error))] dark:text-[hsl(var(--quarks-error-50))]",
      iconColor: "text-[hsl(var(--quarks-error-500))] dark:text-[hsl(var(--quarks-error-500))]",
      defaultIcon: <XCircle className="w-5 h-5" />,
    },
  };

  const config = variants[variant];
  const displayIcon = icon || config.defaultIcon;

  return (
    <div
      className={`
        relative
        p-4 rounded-md
        border
        ${config.bg}
        ${config.border}
        ${className}
      `}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className={`flex-shrink-0 ${config.iconColor}`}>
          {displayIcon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {title && (
            <div className={`${config.text} mb-1 text-sm font-semibold`}>
              {title}
            </div>
          )}
          <div className={`${config.text} text-sm leading-relaxed`}>
            {children}
          </div>
        </div>

        {/* Close button */}
        {onClose && (
          <button
            onClick={onClose}
            className={`
              flex-shrink-0 p-1 rounded-md
              ${config.iconColor}
              hover:bg-black/5 dark:hover:bg-white/5
              transition-colors
            `}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
