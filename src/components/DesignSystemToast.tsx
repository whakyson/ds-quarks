import { toast as sonnerToast } from "sonner@2.0.3";
import { CheckCircle2, AlertCircle, Info, XCircle } from "lucide-react";

// Wrapper para Sonner com estilo QUARKS
export const toast = {
  success: (message: string, options?: { description?: string; duration?: number }) => {
    sonnerToast.success(message, {
      description: options?.description,
      duration: options?.duration || 4000,
      icon: <CheckCircle2 className="w-5 h-5" />,
      className: "!bg-[hsl(var(--background-primary))] !border-[hsl(var(--border-default))] !rounded-md",
      style: {
        borderLeft: "4px solid #10b981",
      },
    });
  },

  error: (message: string, options?: { description?: string; duration?: number }) => {
    sonnerToast.error(message, {
      description: options?.description,
      duration: options?.duration || 4000,
      icon: <XCircle className="w-5 h-5" />,
      className: "!bg-[hsl(var(--background-primary))] !border-[hsl(var(--border-default))] !rounded-md",
      style: {
        borderLeft: "4px solid #ef4444",
      },
    });
  },

  warning: (message: string, options?: { description?: string; duration?: number }) => {
    sonnerToast.warning(message, {
      description: options?.description,
      duration: options?.duration || 4000,
      icon: <AlertCircle className="w-5 h-5" />,
      className: "!bg-[hsl(var(--background-primary))] !border-[hsl(var(--border-default))] !rounded-md",
      style: {
        borderLeft: "4px solid #f59e0b",
      },
    });
  },

  info: (message: string, options?: { description?: string; duration?: number }) => {
    sonnerToast.info(message, {
      description: options?.description,
      duration: options?.duration || 4000,
      icon: <Info className="w-5 h-5" />,
      className: "!bg-[hsl(var(--background-primary))] !border-[hsl(var(--border-default))] !rounded-md",
      style: {
        borderLeft: "4px solid #3b82f6",
      },
    });
  },

  // Toast customizado com cor QUARKS
  quarks: (message: string, options?: { description?: string; duration?: number }) => {
    sonnerToast.success(message, {
      description: options?.description,
      duration: options?.duration || 4000,
      icon: <CheckCircle2 className="w-5 h-5" />,
      className: "!bg-[hsl(var(--background-primary))] !border-[hsl(var(--border-default))] !rounded-md",
      style: {
        borderLeft: "4px solid var(--action-primary)",
      },
    });
  },

  // Toast simples
  message: (message: string, options?: { duration?: number }) => {
    sonnerToast.message(message, {
      duration: options?.duration || 3000,
      className: "!bg-[hsl(var(--background-primary))] !border-[hsl(var(--border-default))] !rounded-md",
    });
  },

  // Promise toast para operações assíncronas
  promise: <T,>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: string | ((data: T) => string);
      error: string | ((error: Error) => string);
    }
  ) => {
    return sonnerToast.promise(promise, {
      loading: messages.loading,
      success: messages.success,
      error: messages.error,
      className: "!bg-[hsl(var(--background-primary))] !border-[hsl(var(--border-default))] !rounded-md",
    });
  },
};

// Tipos exportados
export type ToastFunction = typeof toast;
