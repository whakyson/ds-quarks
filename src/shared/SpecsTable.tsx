import React from 'react';

interface SpecsTableProps {
  children: React.ReactNode;
}

export function SpecsTable({ children }: SpecsTableProps) {
  return (
    <div className="overflow-hidden rounded-md border border-[hsl(var(--border-default))]">
      <table className="w-full">
        <thead>
          <tr className="bg-[hsl(var(--background-secondary))] border-b border-[hsl(var(--border-default))]">
            <th className="px-4 py-3 text-left text-sm font-semibold text-[hsl(var(--text-emphasis))]">
              Propriedade
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-[hsl(var(--text-emphasis))]">
              Valor
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-[hsl(var(--text-emphasis))]">
              Token CSS
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[hsl(var(--border-default))]">
          {children}
        </tbody>
      </table>
    </div>
  );
}

interface SpecRowProps {
  label: string;
  technical?: string;
  value: string;
  token?: string;
}

export function SpecRow({ label, technical, value, token }: SpecRowProps) {
  return (
    <tr className="bg-[hsl(var(--background-primary))]">
      <td className="px-4 py-3 text-sm">
        <div className="text-[hsl(var(--text-emphasis))]">{label}</div>
        {technical && (
          <div className="text-[hsl(var(--text-muted))] text-xs mt-1">
            {technical}
          </div>
        )}
      </td>
      <td className="px-4 py-3">
        <code className="text-sm text-[hsl(var(--text-emphasis))] bg-[hsl(var(--background-secondary))] px-2 py-1 rounded">
          {value}
        </code>
      </td>
      <td className="px-4 py-3">
        {token && (
          <code className="text-sm text-[hsl(var(--quarks-orange-600))] bg-[hsl(var(--quarks-orange-50))] px-2 py-1 rounded">
            var({token})
          </code>
        )}
      </td>
    </tr>
  );
}
