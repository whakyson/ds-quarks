import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

interface DosDontsProps {
  children: React.ReactNode;
}

export function DosDonts({ children }: DosDontsProps) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {children}
    </div>
  );
}

interface DoProps {
  title?: string;
  children: React.ReactNode;
}

export function Do({ title, children }: DoProps) {
  return (
    <div className="space-y-4">
      <h4 className="font-semibold text-[hsl(var(--text-body))] flex items-center gap-2">
        <CheckCircle2 className="w-5 h-5 text-[hsl(var(--quarks-orange-600))]" />
        {title || "Quando Usar"}
      </h4>
      <div className="space-y-3 border-l-2 border-[hsl(var(--border-default))] pl-6">
        {children}
      </div>
    </div>
  );
}

interface DontProps {
  title?: string;
  children: React.ReactNode;
}

export function Dont({ title, children }: DontProps) {
  return (
    <div className="space-y-4">
      <h4 className="font-semibold text-[hsl(var(--text-body))] flex items-center gap-2">
        <XCircle className="w-5 h-5 text-[hsl(var(--quarks-error-500))]" />
        {title || "Quando Não Usar"}
      </h4>
      <div className="space-y-3 border-l-2 border-[hsl(var(--border-default))] pl-6">
        {children}
      </div>
    </div>
  );
}

interface GuidelineItemProps {
  children: React.ReactNode;
}

export function GuidelineItem({ children }: GuidelineItemProps) {
  return (
    <div className="text-[hsl(var(--text-label))]">
      • {children}
    </div>
  );
}
