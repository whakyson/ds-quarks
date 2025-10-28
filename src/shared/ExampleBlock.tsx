import React from 'react';

interface ExampleBlockProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
  dark?: boolean;
}

export function ExampleBlock({ title, description, children, dark = false }: ExampleBlockProps) {
  return (
    <div className="space-y-3">
      {(title || description) && (
        <div>
          {title && (
            <div className="font-medium text-[hsl(var(--text-emphasis))]">
              {title}
            </div>
          )}
          {description && (
            <div className="text-sm text-[hsl(var(--text-label))] mt-1">
              {description}
            </div>
          )}
        </div>
      )}
      <div 
        className={`
          rounded-md p-8 shadow-sm
          ${dark 
            ? 'bg-[hsl(var(--quarks-neutral-900))]' 
            : 'bg-[hsl(var(--background-secondary))]'
          }
        `}
      >
        <div className="flex items-center justify-center">
          {children}
        </div>
      </div>
    </div>
  );
}

interface VariantGridProps {
  children: React.ReactNode;
  columns?: number;
}

export function VariantGrid({ children, columns = 4 }: VariantGridProps) {
  return (
    <div 
      className="grid gap-6"
      style={{ 
        gridTemplateColumns: `repeat(auto-fit, minmax(${columns === 1 ? '100%' : '200px'}, 1fr))` 
      }}
    >
      {children}
    </div>
  );
}

interface VariantItemProps {
  label: string;
  description?: string;
  children: React.ReactNode;
}

export function VariantItem({ label, description, children }: VariantItemProps) {
  return (
    <div className="space-y-3">
      <div>
        <div className="text-sm font-medium text-[hsl(var(--text-emphasis))]">
          {label}
        </div>
        {description && (
          <div className="text-xs text-[hsl(var(--text-label))] mt-1">
            {description}
          </div>
        )}
      </div>
      <div className="flex items-center justify-center p-6 rounded-md bg-[hsl(var(--background-secondary))] shadow-sm">
        {children}
      </div>
    </div>
  );
}
