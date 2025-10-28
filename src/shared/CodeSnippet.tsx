import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeSnippetProps {
  code: string;
  language?: string;
  title?: string;
}

export function CodeSnippet({ code, language = 'tsx', title }: CodeSnippetProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-2">
      {title && (
        <div className="text-sm font-medium text-[hsl(var(--text-emphasis))]">
          {title}
        </div>
      )}
      <div className="relative rounded-md bg-[hsl(var(--quarks-neutral-900))] overflow-hidden shadow-sm">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[hsl(var(--quarks-neutral-800))]">
          <span className="text-xs text-[hsl(var(--quarks-neutral-400))] font-medium">
            {language}
          </span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-3 py-1.5 text-xs rounded-md hover:bg-[hsl(var(--quarks-neutral-800))] text-[hsl(var(--quarks-neutral-300))] transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Copiado!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copiar
              </>
            )}
          </button>
        </div>

        {/* Code */}
        <pre className="p-4 overflow-x-auto text-sm">
          <code className="text-[hsl(var(--quarks-neutral-100))] font-mono leading-relaxed">
            {code}
          </code>
        </pre>
      </div>
    </div>
  );
}
