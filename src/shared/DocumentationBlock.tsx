import React from 'react';

interface DocumentationBlockProps {
  title: string;
  technicalName?: string;
  description: string;
  category?: string;
  children: React.ReactNode;
}

export function DocumentationBlock({
  title,
  technicalName,
  description,
  category,
  children,
}: DocumentationBlockProps) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          {category && (
            <span className="inline-flex items-center rounded-full bg-[hsl(var(--background-secondary))] px-4 py-1.5 text-xs font-medium text-[hsl(var(--text-label))]">
              {category}
            </span>
          )}
        </div>
        
        <div>
          <div className="flex items-baseline gap-3 flex-wrap">
            <h1 className="text-display-md text-[hsl(var(--text-heading))]">{title}</h1>
            {technicalName && (
              <code className="text-[hsl(var(--text-label))] bg-[hsl(var(--background-secondary))] px-4 py-1.5 rounded-md text-sm">
                {technicalName}
              </code>
            )}
          </div>
          <p className="mt-4 text-body text-[hsl(var(--text-label))] max-w-3xl">
            {description}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-12">
        {children}
      </div>
    </div>
  );
}

interface SectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function Section({ title, description, children }: SectionProps) {
  return (
    <section className="space-y-6">
      <div>
        <h3 className="text-h3 text-[hsl(var(--text-heading))]">{title}</h3>
        {description && (
          <p className="mt-2 text-[hsl(var(--text-label))]">{description}</p>
        )}
      </div>
      <div>{children}</div>
    </section>
  );
}
