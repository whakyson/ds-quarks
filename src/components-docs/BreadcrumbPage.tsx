import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemBreadcrumb } from '../components/DesignSystemBreadcrumb';
import { Settings, User, FileText } from 'lucide-react';
import { toast } from '../components/DesignSystemToast';

export function BreadcrumbPage() {
  const basicItems = [
    { label: 'Home', onClick: () => toast.info('Home') },
    { label: 'Projetos', onClick: () => toast.info('Projetos') },
    { label: 'Residencial SP' },
  ];

  const iconItems = [
    { label: 'Home', onClick: () => {} },
    { label: 'Configurações', icon: <Settings className="w-4 h-4" />, onClick: () => {} },
    { label: 'Perfil', icon: <User className="w-4 h-4" /> },
  ];

  return (
    <DocumentationBlock
      title="Breadcrumb"
      technicalName="Breadcrumb"
      category="Components"
      description="Navegação hierárquica mostrando localização atual. Breadcrumbs QUARKS suportam ícones, separadores customizados e collapse."
    >
      <Section title="Básico">
        <ExampleBlock>
          <DesignSystemBreadcrumb items={basicItems} />
        </ExampleBlock>

        <CodeSnippet
          language="tsx"
          code={`const items = [
  { label: 'Home', onClick: () => navigate('/') },
  { label: 'Projetos', onClick: () => navigate('/projetos') },
  { label: 'Residencial SP' }, // Último sem onClick
];

<DesignSystemBreadcrumb items={items} />`}
        />
      </Section>

      <Section title="Com Ícones">
        <ExampleBlock>
          <DesignSystemBreadcrumb items={iconItems} />
        </ExampleBlock>
      </Section>

      <Section title="Com Home Icon">
        <ExampleBlock>
          <DesignSystemBreadcrumb items={basicItems} showHomeIcon />
        </ExampleBlock>
      </Section>

      <Section title="Tamanhos">
        <div className="space-y-4">
          <ExampleBlock>
            <DesignSystemBreadcrumb items={basicItems} size="sm" />
          </ExampleBlock>
          <ExampleBlock>
            <DesignSystemBreadcrumb items={basicItems} size="md" />
          </ExampleBlock>
          <ExampleBlock>
            <DesignSystemBreadcrumb items={basicItems} size="lg" />
          </ExampleBlock>
        </div>
      </Section>

      <Section title="Collapse (maxItems)">
        <ExampleBlock>
          <DesignSystemBreadcrumb
            items={[
              { label: 'Home', onClick: () => {} },
              { label: 'Documentos', onClick: () => {} },
              { label: '2024', onClick: () => {} },
              { label: 'Janeiro', onClick: () => {} },
              { label: 'Relatórios' },
            ]}
            maxItems={4}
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
                <td className="px-6 py-4"><code>items</code></td>
                <td className="px-6 py-4">BreadcrumbItem[]</td>
                <td className="px-6 py-4">-</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>size</code></td>
                <td className="px-6 py-4">sm | md | lg</td>
                <td className="px-6 py-4">md</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>showHomeIcon</code></td>
                <td className="px-6 py-4">boolean</td>
                <td className="px-6 py-4">false</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>maxItems</code></td>
                <td className="px-6 py-4">number</td>
                <td className="px-6 py-4">-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
    </DocumentationBlock>
  );
}
