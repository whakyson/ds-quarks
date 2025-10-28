import { useState } from "react";
import { User } from "lucide-react";

interface DesignSystemAvatarProps {
  src?: string;
  alt?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  fallback?: string;
  shape?: "circle" | "square";
  status?: "online" | "offline" | "away" | "busy";
  showStatus?: boolean;
  className?: string;
}

export function DesignSystemAvatar({
  src,
  alt = "Avatar",
  size = "md",
  fallback,
  shape = "circle",
  status,
  showStatus = false,
  className = "",
}: DesignSystemAvatarProps) {
  const [imageError, setImageError] = useState(false);

  const sizeClasses = {
    xs: "w-6 h-6 text-xs",
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-12 h-12 text-base",
    xl: "w-16 h-16 text-lg",
    "2xl": "w-20 h-20 text-xl",
  };

  const shapeClasses = {
    circle: "rounded-full",
    square: "rounded-md",
  };

  const statusColors = {
    online: "bg-[hsl(var(--quarks-orange-600))]",
    offline: "bg-[hsl(var(--quarks-neutral-400))]",
    away: "bg-[hsl(var(--quarks-orange-400))]",
    busy: "bg-[hsl(var(--quarks-error-500))]",
  };

  const statusSizes = {
    xs: "w-1.5 h-1.5",
    sm: "w-2 h-2",
    md: "w-2.5 h-2.5",
    lg: "w-3 h-3",
    xl: "w-3.5 h-3.5",
    "2xl": "w-4 h-4",
  };

  const getInitials = (text: string) => {
    if (!text) return "";
    const words = text.trim().split(/\s+/);
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase();
    }
    return text.slice(0, 2).toUpperCase();
  };

  const renderContent = () => {
    // Se tem imagem e não deu erro
    if (src && !imageError) {
      return (
        <img
          src={src}
          alt={alt}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover"
        />
      );
    }

    // Se tem fallback text
    if (fallback) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))]">
          <span style={{ fontWeight: 600 }}>{getInitials(fallback)}</span>
        </div>
      );
    }

    // Ícone padrão
    return (
      <div className="w-full h-full flex items-center justify-center bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-muted))]">
        <User className="w-1/2 h-1/2" />
      </div>
    );
  };

  return (
    <div className={`relative inline-block ${className}`}>
      <div
        className={`
          ${sizeClasses[size]}
          ${shapeClasses[shape]}
          overflow-hidden
          border-2 border-[hsl(var(--background-primary))]
          flex-shrink-0
        `}
      >
        {renderContent()}
      </div>

      {/* Status Badge */}
      {showStatus && status && (
        <div
          className={`
            absolute
            ${statusSizes[size]}
            ${statusColors[status]}
            ${shape === "circle" ? "rounded-full" : "rounded"}
            border-2 border-[hsl(var(--background-primary))]
            bottom-0 right-0
          `}
        />
      )}
    </div>
  );
}

// Avatar Group
interface AvatarGroupProps {
  children: React.ReactNode;
  max?: number;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  className?: string;
}

export function AvatarGroup({ children, max = 3, size = "md", className = "" }: AvatarGroupProps) {
  const childrenArray = Array.isArray(children) ? children : [children];
  const visibleChildren = max ? childrenArray.slice(0, max) : childrenArray;
  const remainingCount = max ? Math.max(0, childrenArray.length - max) : 0;

  const sizeClasses = {
    xs: "w-6 h-6 text-xs",
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-12 h-12 text-base",
    xl: "w-16 h-16 text-lg",
    "2xl": "w-20 h-20 text-xl",
  };

  return (
    <div className={`flex items-center -space-x-2 ${className}`}>
      {visibleChildren}

      {remainingCount > 0 && (
        <div
          className={`
            ${sizeClasses[size]}
            rounded-full
            bg-[hsl(var(--background-secondary))]
            border-2 border-[hsl(var(--background-primary))]
            flex items-center justify-center
            text-[hsl(var(--text-label))]
            z-10
          `}
          style={{ fontWeight: 600 }}
        >
          +{remainingCount}
        </div>
      )}
    </div>
  );
}

