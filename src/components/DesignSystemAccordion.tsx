import { ReactNode, useState } from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}

interface DesignSystemAccordionProps {
  items: AccordionItem[];
  type?: "single" | "multiple";
  defaultOpen?: string | string[];
  variant?: "default" | "separated";
}

export function DesignSystemAccordion({
  items,
  type = "single",
  defaultOpen,
  variant = "default",
}: DesignSystemAccordionProps) {
  const [openItems, setOpenItems] = useState<Set<string>>(() => {
    if (defaultOpen) {
      return new Set(Array.isArray(defaultOpen) ? defaultOpen : [defaultOpen]);
    }
    return new Set();
  });

  const toggleItem = (id: string) => {
    const item = items.find(i => i.id === id);
    if (item?.disabled) return;

    setOpenItems((prev) => {
      const newSet = new Set(prev);
      
      if (type === "single") {
        // Single: fecha todos e abre só o clicado
        if (newSet.has(id)) {
          newSet.clear();
        } else {
          newSet.clear();
          newSet.add(id);
        }
      } else {
        // Multiple: toggle individual
        if (newSet.has(id)) {
          newSet.delete(id);
        } else {
          newSet.add(id);
        }
      }
      
      return newSet;
    });
  };

  const isOpen = (id: string) => openItems.has(id);

  if (variant === "separated") {
    return (
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className={`
              rounded-md border border-[hsl(var(--border-default))]
              bg-[hsl(var(--background-primary))]
              overflow-hidden
              transition-all duration-200
              ${isOpen(item.id) ? 'shadow-md' : 'shadow-sm'}
            `}
          >
            <button
              onClick={() => toggleItem(item.id)}
              disabled={item.disabled}
              className={`
                w-full px-6 py-4
                flex items-center justify-between gap-4
                text-left
                transition-colors
                ${item.disabled 
                  ? 'cursor-not-allowed opacity-50' 
                  : 'cursor-pointer hover:bg-[hsl(var(--background-secondary))]'
                }
              `}
            >
              <div className="flex items-center gap-3 flex-1">
                {item.icon && (
                  <span className="w-5 h-5 text-[hsl(var(--text-label))]">
                    {item.icon}
                  </span>
                )}
                <span 
                  className={`${isOpen(item.id) ? 'text-[hsl(var(--action-primary))]' : 'text-[hsl(var(--text-emphasis))]'}`}
                  style={{ fontSize: '15px', fontWeight: 500 }}
                >
                  {item.title}
                </span>
              </div>
              
              <ChevronDown
                className={`
                  w-5 h-5 transition-transform duration-200
                  ${isOpen(item.id) ? 'rotate-180 text-[hsl(var(--action-primary))]' : 'text-[hsl(var(--text-label))]'}
                `}
              />
            </button>

            <div
              className={`
                overflow-hidden transition-all duration-200
                ${isOpen(item.id) ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}
              `}
            >
              <div className="px-6 pb-4 text-[hsl(var(--text-label))]" style={{ fontSize: '14px', lineHeight: '160%' }}>
                {item.content}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Default variant
  return (
    <div className="border border-[hsl(var(--border-default))] rounded-md overflow-hidden bg-[hsl(var(--background-primary))]">
      {items.map((item, index) => (
        <div key={item.id}>
          {index > 0 && <div className="border-t border-[hsl(var(--border-default))]" />}
          
          <button
            onClick={() => toggleItem(item.id)}
            disabled={item.disabled}
            className={`
              w-full px-6 py-4
              flex items-center justify-between gap-4
              text-left
              transition-colors
              ${item.disabled 
                ? 'cursor-not-allowed opacity-50' 
                : 'cursor-pointer hover:bg-[hsl(var(--background-secondary))]'
              }
            `}
          >
            <div className="flex items-center gap-3 flex-1">
              {item.icon && (
                <span className="w-5 h-5 text-[hsl(var(--text-label))]">
                  {item.icon}
                </span>
              )}
              <span 
                className={`${isOpen(item.id) ? 'text-[hsl(var(--action-primary))]' : 'text-[hsl(var(--text-emphasis))]'}`}
                style={{ fontSize: '15px', fontWeight: 500 }}
              >
                {item.title}
              </span>
            </div>
            
            <ChevronDown
              className={`
                w-5 h-5 transition-transform duration-200
                ${isOpen(item.id) ? 'rotate-180 text-[hsl(var(--action-primary))]' : 'text-[hsl(var(--text-label))]'}
              `}
            />
          </button>

          <div
            className={`
              overflow-hidden transition-all duration-200
              ${isOpen(item.id) ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}
            `}
          >
            <div className="px-6 pb-4 text-[hsl(var(--text-label))]" style={{ fontSize: '14px', lineHeight: '160%' }}>
              {item.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

