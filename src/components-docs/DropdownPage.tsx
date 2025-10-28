import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemDropdown, DropdownButton } from '../components/DesignSystemDropdown';
import { DesignSystemButton } from '../components/DesignSystemButton';
import { Settings, User, LogOut, HelpCircle, Trash2, Edit, Copy, Download } from 'lucide-react';
import { toast } from '../components/DesignSystemToast';

export function DropdownPage() {
  const basicItems = [
    { id: '1', label: 'Editar', icon: <Edit className="w-4 h-4" />, onClick: () => toast.success("Editar") },
    { id: '2', label: 'Duplicar', icon: <Copy className="w-4 h-4" />, onClick: () => toast.success("Duplicar") },
    { id: '3', label: 'Download', icon: <Download className="w-4 h-4" />, onClick: () => toast.success("Download") },
    { id: 'div1', label: '', divider: true },
    { id: '4', label: 'Deletar', icon: <Trash2 className="w-4 h-4" />, danger: true, onClick: () => toast.error("Deletar") },
  ];

  const userItems = [
    { id: 'profile', label: 'Meu Perfil', icon: <User className="w-4 h-4" />, onClick: () => {} },
    { id: 'settings', label: 'Configurações', icon: <Settings className="w-4 h-4" />, onClick: () => {} },
    { id: 'help', label: 'Ajuda', icon: <HelpCircle className="w-4 h-4" />, onClick: () => {} },
    { id: 'div', label: '', divider: true },
    { id: 'logout', label: 'Sair', icon: <LogOut className="w-4 h-4" />, danger: true, onClick: () => {} },
  ];

  return (
    <DocumentationBlock
      title="Dropdown"
      technicalName="Dropdown Menu"
      category="Components"
      description="Menus contextuais para ações e navegação. Dropdowns QUARKS usam rounded-lg, suportam ícones, dividers e itens danger."
    >
      <Section title="Anatomia">
        <ExampleBlock>
          <DesignSystemDropdown
            trigger={<DesignSystemButton>Abrir Menu</DesignSystemButton>}
            items={basicItems}
          />
        </ExampleBlock>

        <ul className="mt-6 space-y-2 text-sm text-[hsl(var(--text-label))]">
          <li>• <strong>Border-radius:</strong> rounded-md (4px)</li>
          <li>• <strong>Animação:</strong> fade-in + zoom-in + slide-in</li>
          <li>• <strong>Divider:</strong> Linha separadora</li>
          <li>• <strong>Danger:</strong> Items destrutivos em vermelho</li>
          <li>• <strong>Check:</strong> Indicador de item selecionado</li>
        </ul>
      </Section>

      <Section title="Com Ícones e Descrições">
        <ExampleBlock>
          <div className="flex gap-4">
            <DesignSystemDropdown
              trigger={<DesignSystemButton variant="outline">Ações</DesignSystemButton>}
              items={[
                { 
                  id: 'edit', 
                  label: 'Editar', 
                  icon: <Edit className="w-4 h-4" />,
                  description: 'Modificar este item',
                  onClick: () => toast.info("Editando...") 
                },
                { 
                  id: 'copy', 
                  label: 'Duplicar', 
                  icon: <Copy className="w-4 h-4" />,
                  description: 'Criar uma cópia',
                  onClick: () => toast.info("Duplicando...") 
                },
              ]}
            />
          </div>
        </ExampleBlock>

        <CodeSnippet
          language="tsx"
          code={`const items = [
  { 
    id: 'edit', 
    label: 'Editar',
    icon: <Edit className="w-4 h-4" />,
    description: 'Modificar este item',
    onClick: () => {}
  },
];

<DesignSystemDropdown trigger={<button>Abrir</button>} items={items} />`}
        />
      </Section>

      <Section title="Alinhamento">
        <ExampleBlock>
          <div className="flex justify-between">
            <DesignSystemDropdown
              trigger={<DesignSystemButton size="sm">Left Align</DesignSystemButton>}
              items={basicItems}
              align="left"
            />
            <DesignSystemDropdown
              trigger={<DesignSystemButton size="sm">Right Align</DesignSystemButton>}
              items={basicItems}
              align="right"
            />
          </div>
        </ExampleBlock>

        <CodeSnippet
          language="tsx"
          code={`<DesignSystemDropdown align="left" />  // Padrão
<DesignSystemDropdown align="right" />`}
        />
      </Section>

      <Section title="Dropdown Button">
        <ExampleBlock>
          <div className="flex gap-4">
            <DropdownButton label="Ações" items={basicItems} variant="primary" />
            <DropdownButton label="Menu" items={basicItems} variant="outline" />
            <DropdownButton label="Opções" items={basicItems} variant="ghost" size="sm" />
          </div>
        </ExampleBlock>

        <CodeSnippet
          language="tsx"
          code={`import { DropdownButton } from './components/DesignSystemDropdown';

<DropdownButton label="Ações" items={items} variant="primary" />
<DropdownButton label="Menu" items={items} variant="outline" />
<DropdownButton label="Opções" items={items} variant="ghost" />`}
        />
      </Section>

      <Section title="Exemplo: Menu de Usuário">
        <ExampleBlock>
          <DesignSystemDropdown
            trigger={
              <button className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-[hsl(var(--background-secondary))] transition-colors">
                <div className="w-8 h-8 rounded-full bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] flex items-center justify-center text-sm font-medium">
                  JS
                </div>
                <span className="text-[hsl(var(--text-emphasis))] text-sm">João Silva</span>
              </button>
            }
            items={userItems}
            align="right"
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
                <td className="px-6 py-4"><code>trigger</code></td>
                <td className="px-6 py-4">ReactNode</td>
                <td className="px-6 py-4">-</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>items</code></td>
                <td className="px-6 py-4">DropdownItem[]</td>
                <td className="px-6 py-4">-</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>align</code></td>
                <td className="px-6 py-4">left | right</td>
                <td className="px-6 py-4">left</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>width</code></td>
                <td className="px-6 py-4">auto | trigger</td>
                <td className="px-6 py-4">auto</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <h4 className="text-[hsl(var(--text-emphasis))] mb-3">DropdownItem</h4>
          <CodeSnippet
            language="tsx"
            code={`interface DropdownItem {
  id: string;
  label: string;
  icon?: ReactNode;
  description?: string;
  disabled?: boolean;
  danger?: boolean;
  divider?: boolean;
  onClick?: () => void;
}`}
          />
        </div>
      </Section>
    </DocumentationBlock>
  );
}


