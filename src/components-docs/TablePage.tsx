import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemTable, TableBadge, TableActions } from '../components/DesignSystemTable';
import { Edit, Trash2, Eye } from 'lucide-react';

export function TablePage() {
  const [sortBy, setSortBy] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const projectsData = [
    { id: 1, name: 'Residencial SP', client: 'João Silva', power: 10.5, status: 'active', date: '2024-01-15' },
    { id: 2, name: 'Comercial RJ', client: 'Maria Santos', power: 25.0, status: 'pending', date: '2024-01-20' },
    { id: 3, name: 'Industrial MG', client: 'Pedro Costa', power: 50.0, status: 'active', date: '2024-02-01' },
    { id: 4, name: 'Residencial BA', client: 'Ana Souza', power: 8.5, status: 'completed', date: '2024-02-10' },
  ];

  const handleSort = (key: string) => {
    if (sortBy === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(key);
      setSortOrder('asc');
    }
  };

  const sortedData = [...projectsData].sort((a, b) => {
    if (!sortBy) return 0;
    const aVal = a[sortBy as keyof typeof a];
    const bVal = b[sortBy as keyof typeof b];
    const modifier = sortOrder === 'asc' ? 1 : -1;
    return aVal > bVal ? modifier : -modifier;
  });

  const projectColumns = [
    { key: 'name', header: 'Projeto', sortable: true },
    { key: 'client', header: 'Cliente', sortable: true },
    { 
      key: 'power', 
      header: 'Potência', 
      sortable: true,
      render: (value: number) => `${value} kWp`
    },
    {
      key: 'status',
      header: 'Status',
      render: (value: string) => {
        const variants = {
          active: 'success' as const,
          pending: 'warning' as const,
          completed: 'default' as const,
        };
        const labels = {
          active: 'Ativo',
          pending: 'Pendente',
          completed: 'Concluído',
        };
        return <TableBadge variant={variants[value as keyof typeof variants]}>{labels[value as keyof typeof labels]}</TableBadge>;
      }
    },
    {
      key: 'actions',
      header: 'Ações',
      align: 'right' as const,
      render: () => (
        <TableActions>
          <button className="p-2 hover:bg-[hsl(var(--background-secondary))] rounded-lg transition-colors">
            <Eye className="w-4 h-4 text-[hsl(var(--text-label))]" />
          </button>
          <button className="p-2 hover:bg-[hsl(var(--background-secondary))] rounded-lg transition-colors">
            <Edit className="w-4 h-4 text-[hsl(var(--text-label))]" />
          </button>
          <button className="p-2 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors">
            <Trash2 className="w-4 h-4 text-red-600" />
          </button>
        </TableActions>
      ),
    },
  ];

  return (
    <DocumentationBlock
      title="Table"
      technicalName="Table / DataGrid"
      category="Components"
      description="Tabelas de dados com ordenação, hover e estilos customizáveis. Tables QUARKS usam rounded-lg e suportam renderização personalizada."
    >
      <Section title="Anatomia">
        <ExampleBlock>
          <DesignSystemTable
            columns={[
              { key: 'id', header: 'ID' },
              { key: 'name', header: 'Nome' },
              { key: 'value', header: 'Valor' },
            ]}
            data={[
              { id: 1, name: 'Item A', value: '100' },
              { id: 2, name: 'Item B', value: '200' },
            ]}
          />
        </ExampleBlock>

        <ul className="mt-6 space-y-2 text-sm text-[hsl(var(--text-label))]">
          <li>• <strong>Border-radius:</strong> rounded-lg no container</li>
          <li>• <strong>Header:</strong> bg-secondary com font-semibold</li>
          <li>• <strong>Hover:</strong> Row hover com bg-secondary</li>
          <li>• <strong>Sort:</strong> Ordenação com ícones ChevronsUpDown</li>
        </ul>
      </Section>

      <Section title="Com Ordenação">
        <ExampleBlock>
          <DesignSystemTable
            columns={projectColumns}
            data={sortedData}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
          />
        </ExampleBlock>

        <CodeSnippet
          language="tsx"
          code={`const [sortBy, setSortBy] = useState('');
const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

const columns = [
  { key: 'name', header: 'Nome', sortable: true },
  { key: 'value', header: 'Valor', sortable: true },
];

const handleSort = (key: string) => {
  if (sortBy === key) {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  } else {
    setSortBy(key);
    setSortOrder('asc');
  }
};

<DesignSystemTable
  columns={columns}
  data={data}
  sortBy={sortBy}
  sortOrder={sortOrder}
  onSort={handleSort}
/>`}
        />
      </Section>

      <Section title="Renderização Customizada">
        <ExampleBlock>
          <DesignSystemTable
            columns={[
              { key: 'name', header: 'Nome' },
              { 
                key: 'status', 
                header: 'Status',
                render: (value) => (
                  <TableBadge variant={value === 'Ativo' ? 'success' : 'warning'}>
                    {value}
                  </TableBadge>
                )
              },
              {
                key: 'actions',
                header: 'Ações',
                align: 'right' as const,
                render: () => (
                  <TableActions>
                    <button className="p-2 hover:bg-[hsl(var(--background-secondary))] rounded-lg">
                      <Edit className="w-4 h-4" />
                    </button>
                  </TableActions>
                ),
              },
            ]}
            data={[
              { id: 1, name: 'Projeto A', status: 'Ativo' },
              { id: 2, name: 'Projeto B', status: 'Pendente' },
            ]}
          />
        </ExampleBlock>
      </Section>

      <Section title="Variações de Estilo">
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Striped (Zebra)</h4>
            <ExampleBlock>
              <DesignSystemTable
                columns={[
                  { key: 'id', header: 'ID' },
                  { key: 'name', header: 'Nome' },
                ]}
                data={[
                  { id: 1, name: 'Item 1' },
                  { id: 2, name: 'Item 2' },
                  { id: 3, name: 'Item 3' },
                  { id: 4, name: 'Item 4' },
                ]}
                striped
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Compact</h4>
            <ExampleBlock>
              <DesignSystemTable
                columns={[
                  { key: 'id', header: 'ID' },
                  { key: 'name', header: 'Nome' },
                ]}
                data={[
                  { id: 1, name: 'Item 1' },
                  { id: 2, name: 'Item 2' },
                ]}
                compact
              />
            </ExampleBlock>
          </div>
        </div>

        <CodeSnippet
          language="tsx"
          code={`<DesignSystemTable striped />  // Linhas alternadas
<DesignSystemTable compact /> // Padding reduzido
<DesignSystemTable hoverable={false} /> // Sem hover`}
        />
      </Section>

      <Section title="Estado Vazio">
        <ExampleBlock>
          <DesignSystemTable
            columns={[
              { key: 'id', header: 'ID' },
              { key: 'name', header: 'Nome' },
            ]}
            data={[]}
            emptyMessage="Nenhum projeto encontrado"
          />
        </ExampleBlock>
      </Section>

      <Section title="API / Props">
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[hsl(var(--background-primary))]">
              <tr>
                <th className="px-6 py-4 text-left font-medium">Prop</th>
                <th className="px-6 py-4 text-left font-medium">Tipo</th>
                <th className="px-6 py-4 text-left font-medium">Padrão</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[hsl(var(--border-default))]">
              <tr>
                <td className="px-6 py-4"><code>columns</code></td>
                <td className="px-6 py-4">TableColumn[]</td>
                <td className="px-6 py-4">-</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>data</code></td>
                <td className="px-6 py-4">any[]</td>
                <td className="px-6 py-4">-</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>sortBy</code></td>
                <td className="px-6 py-4">string</td>
                <td className="px-6 py-4">-</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>sortOrder</code></td>
                <td className="px-6 py-4">asc | desc</td>
                <td className="px-6 py-4">asc</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>onSort</code></td>
                <td className="px-6 py-4">function</td>
                <td className="px-6 py-4">-</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>hoverable</code></td>
                <td className="px-6 py-4">boolean</td>
                <td className="px-6 py-4">true</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>striped</code></td>
                <td className="px-6 py-4">boolean</td>
                <td className="px-6 py-4">false</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>compact</code></td>
                <td className="px-6 py-4">boolean</td>
                <td className="px-6 py-4">false</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <h4 className="text-[hsl(var(--text-emphasis))] mb-3">TableColumn Interface</h4>
          <CodeSnippet
            language="tsx"
            code={`interface TableColumn {
  key: string;
  header: string;
  sortable?: boolean;
  align?: 'left' | 'center' | 'right';
  width?: string;
  render?: (value: any, row: any, index: number) => ReactNode;
}`}
          />
        </div>
      </Section>
    </DocumentationBlock>
  );
}
