import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, MoreHorizontal } from "lucide-react";

interface DesignSystemPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  showFirstLast?: boolean;
  size?: "sm" | "md" | "lg";
}

export function DesignSystemPagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  showFirstLast = true,
  size = "md",
}: DesignSystemPaginationProps) {
  const sizeClasses = {
    sm: "h-8 min-w-[32px] text-sm",
    md: "h-10 min-w-[40px] text-sm",
    lg: "h-12 min-w-[48px] text-base",
  };

  const iconSizes = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  // Gera array de páginas a serem exibidas
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];

    // Se total de páginas for pequeno, mostra todas
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
      return pages;
    }

    // Sempre mostra primeira página
    pages.push(1);

    // Calcula início e fim do range
    const leftSiblingIndex = Math.max(currentPage - siblingCount, 2);
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages - 1);

    const shouldShowLeftDots = leftSiblingIndex > 2;
    const shouldShowRightDots = rightSiblingIndex < totalPages - 1;

    // Adiciona dots à esquerda se necessário
    if (shouldShowLeftDots) {
      pages.push("left-dots");
    }

    // Adiciona páginas do range
    for (let i = leftSiblingIndex; i <= rightSiblingIndex; i++) {
      pages.push(i);
    }

    // Adiciona dots à direita se necessário
    if (shouldShowRightDots) {
      pages.push("right-dots");
    }

    // Sempre mostra última página
    pages.push(totalPages);

    return pages;
  };

  const pages = getPageNumbers();

  const PageButton = ({ page, isActive = false }: { page: number; isActive?: boolean }) => (
    <button
      onClick={() => onPageChange(page)}
      disabled={isActive}
      className={`
        ${sizeClasses[size]}
        px-3
        rounded-md
        transition-all
        ${
          isActive
            ? "bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] font-medium shadow-sm"
            : "text-[hsl(var(--text-emphasis))] hover:bg-[hsl(var(--background-secondary))]"
        }
        disabled:cursor-default
      `}
      style={{ fontWeight: isActive ? 600 : 400 }}
    >
      {page}
    </button>
  );

  const NavButton = ({
    onClick,
    disabled,
    icon,
    label,
  }: {
    onClick: () => void;
    disabled: boolean;
    icon: React.ReactNode;
    label: string;
  }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${sizeClasses[size]}
        px-3
        rounded-md
        border border-[hsl(var(--border-default))]
        text-[hsl(var(--text-emphasis))]
        hover:bg-[hsl(var(--background-secondary))]
        transition-colors
        disabled:opacity-50
        disabled:cursor-not-allowed
      `}
      aria-label={label}
    >
      {icon}
    </button>
  );

  return (
    <nav className="flex items-center gap-2" aria-label="Pagination">
      {/* First Page */}
      {showFirstLast && (
        <NavButton
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          icon={<ChevronsLeft className={iconSizes[size]} />}
          label="Primeira página"
        />
      )}

      {/* Previous Page */}
      <NavButton
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        icon={<ChevronLeft className={iconSizes[size]} />}
        label="Página anterior"
      />

      {/* Page Numbers */}
      <div className="flex items-center gap-1">
        {pages.map((page, index) => {
          if (typeof page === "string") {
            return (
              <div
                key={`dots-${index}`}
                className={`${sizeClasses[size]} px-2 flex items-center justify-center text-[hsl(var(--text-muted))]`}
              >
                <MoreHorizontal className={iconSizes[size]} />
              </div>
            );
          }

          return <PageButton key={page} page={page} isActive={page === currentPage} />;
        })}
      </div>

      {/* Next Page */}
      <NavButton
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        icon={<ChevronRight className={iconSizes[size]} />}
        label="Próxima página"
      />

      {/* Last Page */}
      {showFirstLast && (
        <NavButton
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          icon={<ChevronsRight className={iconSizes[size]} />}
          label="Última página"
        />
      )}
    </nav>
  );
}

// Componente de informação de páginas
interface PaginationInfoProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export function PaginationInfo({ currentPage, totalPages, totalItems, itemsPerPage }: PaginationInfoProps) {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="text-sm text-[hsl(var(--text-label))]">
      Mostrando <span className="font-medium text-[hsl(var(--text-emphasis))]">{startItem}</span> a{" "}
      <span className="font-medium text-[hsl(var(--text-emphasis))]">{endItem}</span> de{" "}
      <span className="font-medium text-[hsl(var(--text-emphasis))]">{totalItems}</span> resultados
    </div>
  );
}


