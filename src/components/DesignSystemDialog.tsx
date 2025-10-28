import { ReactNode, useEffect } from "react";
import { X } from "lucide-react";

interface DesignSystemDialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  showCloseButton?: boolean;
}

export function DesignSystemDialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  showCloseButton = true,
}: DesignSystemDialogProps) {
  // Previne scroll do body quando dialog está aberto
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Fecha ao pressionar ESC
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onClose();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open, onClose]);

  if (!open) return null;

  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in"
        onClick={onClose}
      />

      {/* Dialog */}
      <div
        className={`
          relative w-full ${sizeClasses[size]}
          bg-[hsl(var(--background-primary))]
          rounded-md
          shadow-2xl
          animate-in zoom-in-95 slide-in-from-bottom-4
          duration-200
        `}
      >
        {/* Header */}
        {(title || showCloseButton) && (
          <div className="flex items-start justify-between p-6 pb-4">
            <div className="flex-1">
              {title && (
                <h2 className="text-[hsl(var(--text-emphasis))] text-xl font-semibold">
                  {title}
                </h2>
              )}
              {description && (
                <p className="mt-2 text-[hsl(var(--text-label))] text-sm">
                  {description}
                </p>
              )}
            </div>

            {showCloseButton && (
              <button
                onClick={onClose}
                className="
                  ml-4 p-2 rounded-full
                  text-[hsl(var(--text-label))]
                  hover:bg-[hsl(var(--background-secondary))]
                  hover:text-[hsl(var(--text-emphasis))]
                  transition-colors
                "
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        )}

        {/* Content */}
        <div className="px-6 pb-6">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="px-6 py-4 border-t border-[hsl(var(--border-default))] bg-[hsl(var(--background-secondary))] rounded-b-2xl">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

// Componente de botões padrão para footer
interface DialogActionsProps {
  onCancel?: () => void;
  onConfirm?: () => void;
  cancelLabel?: string;
  confirmLabel?: string;
  confirmVariant?: "primary" | "danger";
  isLoading?: boolean;
}

export function DialogActions({
  onCancel,
  onConfirm,
  cancelLabel = "Cancelar",
  confirmLabel = "Confirmar",
  confirmVariant = "primary",
  isLoading = false,
}: DialogActionsProps) {
  const confirmColors = {
    primary: "bg-[hsl(var(--action-primary))] hover:bg-[hsl(var(--action-primary-hover))] text-[hsl(var(--text-on-primary))]",
    danger: "bg-[hsl(var(--quarks-error-500))] hover:bg-[hsl(var(--quarks-error-600))] text-[hsl(var(--text-on-error))]",
  };

  return (
    <div className="flex items-center justify-end gap-3">
      {onCancel && (
        <button
          onClick={onCancel}
          disabled={isLoading}
          className="
            px-6 py-2.5 rounded-full
            border border-[hsl(var(--border-default))]
            text-[hsl(var(--text-emphasis))]
            hover:bg-[hsl(var(--background-primary))]
            transition-colors
            disabled:opacity-50 disabled:cursor-not-allowed
          "
          style={{ fontSize: '14px', fontWeight: 500 }}
        >
          {cancelLabel}
        </button>
      )}

      {onConfirm && (
        <button
          onClick={onConfirm}
          disabled={isLoading}
          className={`
            px-6 py-2.5 rounded-full
            ${confirmColors[confirmVariant]}
            transition-colors
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
          style={{ fontSize: '14px', fontWeight: 500 }}
        >
          {isLoading ? "Aguarde..." : confirmLabel}
        </button>
      )}
    </div>
  );
}
