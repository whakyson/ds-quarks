import { ReactNode } from "react";
import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react";

export interface TableColumn<T = any> {
  key: string;
  header: string;
  sortable?: boolean;
  align?: "left" | "center" | "right";
  width?: string;
  render?: (value: any, row: T, index: number) => ReactNode;
}

interface DesignSystemTableProps<T = any> {
  columns: TableColumn<T>[];
  data: T[];
  keyField?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  onSort?: (key: string) => void;
  hoverable?: boolean;
  striped?: boolean;
  compact?: boolean;
  emptyMessage?: string;
}

export function DesignSystemTable<T extends Record<string, any>>({
  columns,
  data,
  keyField = "id",
  sortBy,
  sortOrder = "asc",
  onSort,
  hoverable = true,
  striped = false,
  compact = false,
  emptyMessage = "Nenhum dado disponível",
}: DesignSystemTableProps<T>) {
  const handleSort = (key: string, sortable?: boolean) => {
    if (!sortable || !onSort) return;
    onSort(key);
  };

  const renderSortIcon = (columnKey: string, sortable?: boolean) => {
    if (!sortable) return null;

    if (sortBy !== columnKey) {
      return <ChevronsUpDown className="w-4 h-4 text-[hsl(var(--text-muted))]" />;
    }

    return sortOrder === "asc" ? (
      <ChevronUp className="w-4 h-4 text-[hsl(var(--action-primary))]" />
    ) : (
      <ChevronDown className="w-4 h-4 text-[hsl(var(--action-primary))]" />
    );
  };

  const getCellValue = (row: T, column: TableColumn<T>, index: number) => {
    const value = row[column.key];
    
    if (column.render) {
      return column.render(value, row, index);
    }

    return value;
  };

  const alignClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <div className="w-full overflow-x-auto rounded-md border border-[hsl(var(--border-default))]">
      <table className="w-full">
        {/* Header */}
        <thead className="bg-[hsl(var(--background-secondary))]">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className={`
                  ${compact ? "px-4 py-3" : "px-6 py-4"}
                  ${alignClasses[column.align || "left"]}
                  text-[hsl(var(--text-emphasis))]
                  ${column.sortable ? "cursor-pointer select-none" : ""}
                `}
                style={{ 
                  fontSize: '14px', 
                  fontWeight: 600,
                  width: column.width,
                }}
                onClick={() => handleSort(column.key, column.sortable)}
              >
                <div className="flex items-center gap-2 justify-start">
                  {column.header}
                  {renderSortIcon(column.key, column.sortable)}
                </div>
              </th>
            ))}
          </tr>
        </thead>

        {/* Body */}
        <tbody className="bg-[hsl(var(--background-primary))]">
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-6 py-12 text-center text-[hsl(var(--text-label))]"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr
                key={row[keyField] || rowIndex}
                className={`
                  border-t border-[hsl(var(--border-default))]
                  ${hoverable ? "hover:bg-[hsl(var(--background-secondary))] transition-colors" : ""}
                  ${striped && rowIndex % 2 === 1 ? "bg-[hsl(var(--background-secondary))]/50" : ""}
                `}
              >
                {columns.map((column) => (
                  <td
                    key={`${row[keyField]}-${column.key}`}
                    className={`
                      ${compact ? "px-4 py-3" : "px-6 py-4"}
                      ${alignClasses[column.align || "left"]}
                      text-[hsl(var(--text-emphasis))]
                    `}
                    style={{ fontSize: '14px' }}
                  >
                    {getCellValue(row, column, rowIndex)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

// Table Cell Components para renderização customizada
export const TableBadge = ({ children, variant = "default" }: { children: ReactNode; variant?: "default" | "success" | "warning" | "error" }) => {
  const variants = {
    default: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100",
    success: "bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-emphasis))] dark:bg-[hsl(var(--background-secondary))]/20 dark:text-[hsl(var(--text-label))]",
    warning: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
    error: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  };

  return (
    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
};

export const TableActions = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex items-center gap-2">
      {children}
    </div>
  );
};

