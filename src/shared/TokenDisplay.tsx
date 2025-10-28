import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface TokenDisplayProps {
  cssVar: string;
  value?: string;
  hsl?: string;
  label: string;
  description?: string;
  preview?: React.ReactNode;
}

export function TokenDisplay({
  cssVar,
  value,
  hsl,
  label,
  description,
  preview,
}: TokenDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative bg-[hsl(var(--background-secondary))] rounded-md overflow-hidden hover:shadow-sm transition-shadow">
      {/* Preview Area - Material 3 Style */}
      {preview && (
        <div className="w-full h-24 flex items-center justify-center bg-[hsl(var(--background-primary))]">
          {preview}
        </div>
      )}

      {/* Content Area */}
      <div className="p-4 space-y-2">
        {/* Label */}
        <div className="flex items-start justify-between gap-2">
          <div className="font-medium text-sm text-[hsl(var(--text-emphasis))]">
            {label}
          </div>
          <button
            onClick={() => handleCopy(`var(${cssVar})`)}
            className="flex-shrink-0 p-1.5 rounded-md hover:bg-[hsl(var(--background-primary))] transition-colors"
            title="Copiar"
          >
            {copied ? (
              <Check className="w-4 h-4 text-[hsl(var(--text-emphasis))]" />
            ) : (
              <Copy className="w-4 h-4 text-[hsl(var(--text-muted))]" />
            )}
          </button>
        </div>

        {/* Description */}
        {description && (
          <p className="text-xs text-[hsl(var(--text-label))] leading-relaxed">
            {description}
          </p>
        )}

        {/* Token CSS Variable */}
        <code className="block text-xs font-mono text-[hsl(var(--text-label))] bg-[hsl(var(--background-primary))] px-3 py-2 rounded-md">
          var({cssVar})
        </code>

        {/* Values */}
        {(value || hsl) && (
          <div className="flex items-center gap-3 pt-1">
            {value && (
              <span className="text-xs text-[hsl(var(--text-muted))]">
                {value}
              </span>
            )}
            {hsl && (
              <span className="text-xs text-[hsl(var(--text-muted))]">
                {hsl}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface ColorTokenDisplayProps {
  cssVar: string;
  hsl: string;
  label: string;
  description?: string;
}

export function ColorTokenDisplay({
  cssVar,
  hsl,
  label,
  description,
}: ColorTokenDisplayProps) {
  return (
    <TokenDisplay
      cssVar={cssVar}
      hsl={hsl}
      label={label}
      description={description}
      preview={
        <div
          className="w-12 h-12 rounded-md border border-[hsl(var(--border-default))] shadow-sm"
          style={{ backgroundColor: `hsl(${hsl})` }}
        />
      }
    />
  );
}
