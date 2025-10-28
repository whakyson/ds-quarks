import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemTabs, TabItem } from '../components/DesignSystemTabs';
import { Home, User, Settings, BarChart3, Zap, Shield } from 'lucide-react';

export function TabsPage() {
  const basicTabs: TabItem[] = [
    {
      id: 'overview',
      label: 'Visão Geral',
      content: (
        <div className="p-6 bg-[hsl(var(--background-secondary))] rounded-md">
          <h3 className="text-[hsl(var(--text-emphasis))] mb-2">Visão Geral do Sistema</h3>
          <p className="text-[hsl(var(--text-label))]">
            Acompanhe o desempenho geral do seu sistema de energia solar.
          </p>
        </div>
      ),
    },
    {
      id: 'production',
      label: 'Produção',
      content: (
        <div className="p-6 bg-[hsl(var(--background-secondary))] rounded-md">
          <h3 className="text-[hsl(var(--text-emphasis))] mb-2">Produção de Energia</h3>
          <p className="text-[hsl(var(--text-label))]">
            Dados detalhados sobre a geração de energia do seu sistema.
          </p>
        </div>
      ),
    },
    {
      id: 'consumption',
      label: 'Consumo',
      content: (
        <div className="p-6 bg-[hsl(var(--background-secondary))] rounded-md">
          <h3 className="text-[hsl(var(--text-emphasis))] mb-2">Consumo de Energia</h3>
          <p className="text-[hsl(var(--text-label))]">
            Monitore o consumo de energia da sua residência ou empresa.
          </p>
        </div>
      ),
    },
  ];

  const iconTabs: TabItem[] = [
    {
      id: 'home',
      label: 'Início',
      icon: <Home className="w-4 h-4" />,
      content: (
        <div className="space-y-4">
          <h3 className="text-[hsl(var(--text-emphasis))]">Página Inicial</h3>
          <p className="text-[hsl(var(--text-label))]">
            Bem-vindo ao painel de controle do seu sistema QUARKS +Energia.
          </p>
        </div>
      ),
    },
    {
      id: 'analytics',
      label: 'Análises',
      icon: <BarChart3 className="w-4 h-4" />,
      content: (
        <div className="space-y-4">
          <h3 className="text-[hsl(var(--text-emphasis))]">Análises e Relatórios</h3>
          <p className="text-[hsl(var(--text-label))]">
            Visualize gráficos e relatórios detalhados sobre seu sistema.
          </p>
        </div>
      ),
    },
    {
      id: 'profile',
      label: 'Perfil',
      icon: <User className="w-4 h-4" />,
      content: (
        <div className="space-y-4">
          <h3 className="text-[hsl(var(--text-emphasis))]">Seu Perfil</h3>
          <p className="text-[hsl(var(--text-label))]">
            Gerencie suas informações pessoais e preferências da conta.
          </p>
        </div>
      ),
    },
    {
      id: 'settings',
      label: 'Configurações',
      icon: <Settings className="w-4 h-4" />,
      content: (
        <div className="space-y-4">
          <h3 className="text-[hsl(var(--text-emphasis))]">Configurações</h3>
          <p className="text-[hsl(var(--text-label))]">
            Ajuste as configurações do sistema e notificações.
          </p>
        </div>
      ),
    },
  ];

  return (
    <DocumentationBlock
      title="Tabs"
      technicalName="Tabs"
      category="Components"
      description="Sistema de abas para organizar conteúdo em seções navegáveis. Tabs QUARKS tem duas variantes: underline e pills, ambas com cor laranja var(--action-primary)."
    >
      {/* Anatomia */}
      <Section
        title="Anatomia"
        description="Estrutura e elementos que compõem os Tabs QUARKS."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-8 shadow-sm">
          <div className="space-y-6">
            <ExampleBlock>
              <DesignSystemTabs tabs={basicTabs} />
            </ExampleBlock>

            <div className="pt-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Variante Underline:</strong> Linha inferior laranja var(--action-primary) (h-0.5)</li>
                <li>• <strong>Variante Pills:</strong> Background laranja com rounded-md</li>
                <li>• <strong>Cor ativa:</strong> Texto var(--action-primary) (underline) ou branco (pills)</li>
                <li>• <strong>Hover:</strong> Cor primary nos inativos</li>
                <li>• <strong>Ícones:</strong> Suporte para ícones Lucide</li>
                <li>• <strong>Transições:</strong> Suaves 200ms</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Variantes */}
      <Section
        title="Variantes"
        description="Dois estilos visuais: underline e pills."
      >
        <div className="space-y-8">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Underline (Padrão)</h4>
            <p className="text-[hsl(var(--text-label))] text-sm mb-4">
              Linha inferior indicando a aba ativa. Ideal para navegação principal.
            </p>
            <ExampleBlock>
              <DesignSystemTabs tabs={basicTabs} variant="underline" />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Pills</h4>
            <p className="text-[hsl(var(--text-label))] text-sm mb-4">
              Background destacado para a aba ativa. Ideal para filtros e toggle groups.
            </p>
            <ExampleBlock>
              <DesignSystemTabs tabs={basicTabs} variant="pills" />
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { DesignSystemTabs } from './components/DesignSystemTabs';

const tabs = [
  { id: 'tab1', label: 'Tab 1', content: <div>Content 1</div> },
  { id: 'tab2', label: 'Tab 2', content: <div>Content 2</div> },
];

// Underline (padrão)
<DesignSystemTabs tabs={tabs} variant="underline" />

// Pills
<DesignSystemTabs tabs={tabs} variant="pills" />`}
          />
        </div>
      </Section>

      {/* Com Ícones */}
      <Section
        title="Tabs com Ícones"
        description="Adicione ícones para melhorar a compreensão."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Underline com Ícones</h4>
            <ExampleBlock>
              <DesignSystemTabs tabs={iconTabs} variant="underline" />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Pills com Ícones</h4>
            <ExampleBlock>
              <DesignSystemTabs tabs={iconTabs} variant="pills" />
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { Home, User, Settings } from 'lucide-react';

const tabs = [
  { 
    id: 'home', 
    label: 'Início', 
    icon: <Home className="w-4 h-4" />,
    content: <div>Home content</div>
  },
  { 
    id: 'profile', 
    label: 'Perfil', 
    icon: <User className="w-4 h-4" />,
    content: <div>Profile content</div>
  },
];

<DesignSystemTabs tabs={tabs} />`}
          />
        </div>
      </Section>

      {/* Full Width */}
      <Section
        title="Largura Completa"
        description="Tabs que ocupam toda a largura disponível."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Underline Full Width</h4>
            <ExampleBlock>
              <DesignSystemTabs tabs={basicTabs} variant="underline" fullWidth />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Pills Full Width</h4>
            <ExampleBlock>
              <DesignSystemTabs tabs={basicTabs} variant="pills" fullWidth />
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemTabs tabs={tabs} fullWidth />`}
          />
        </div>
      </Section>

      {/* Com Tabs Desabilitadas */}
      <Section
        title="Tabs Desabilitadas"
        description="Desabilite tabs específicas quando necessário."
      >
        <ExampleBlock>
          <DesignSystemTabs
            tabs={[
              {
                id: 'basic',
                label: 'Plano Básico',
                content: <div className="p-6 bg-[hsl(var(--background-secondary))] rounded-md">
                  <p className="text-[hsl(var(--text-label))]">Plano básico disponível</p>
                </div>,
              },
              {
                id: 'pro',
                label: 'Plano Pro',
                content: <div>Pro content</div>,
                disabled: true,
              },
              {
                id: 'enterprise',
                label: 'Empresarial',
                content: <div>Enterprise content</div>,
                disabled: true,
              },
            ]}
            variant="underline"
          />
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`const tabs = [
  { id: 'tab1', label: 'Disponível', content: <div>...</div> },
  { id: 'tab2', label: 'Bloqueado', content: <div>...</div>, disabled: true },
];

<DesignSystemTabs tabs={tabs} />`}
          />
        </div>
      </Section>

      {/* Exemplo: Dashboard */}
      <Section
        title="Exemplo: Dashboard de Energia"
        description="Tabs para organizar diferentes visões de dados."
      >
        <ExampleBlock>
          <div className="bg-[hsl(var(--background-primary))] rounded-md border border-[hsl(var(--border-default))] p-6">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-6">Monitoramento de Energia</h3>
            
            <DesignSystemTabs
              tabs={[
                {
                  id: 'today',
                  label: 'Hoje',
                  icon: <Zap className="w-4 h-4" />,
                  content: (
                    <div className="grid md:grid-cols-3 gap-4 mt-4">
                      <div className="p-4 bg-[hsl(var(--background-secondary))] rounded-md">
                        <div className="text-[hsl(var(--text-muted))] text-xs mb-1">Geração</div>
                        <div className="text-[hsl(var(--text-emphasis))] text-2xl">45.2 kWh</div>
                      </div>
                      <div className="p-4 bg-[hsl(var(--background-secondary))] rounded-md">
                        <div className="text-[hsl(var(--text-muted))] text-xs mb-1">Consumo</div>
                        <div className="text-[hsl(var(--text-emphasis))] text-2xl">38.7 kWh</div>
                      </div>
                      <div className="p-4 bg-[hsl(var(--background-secondary))] rounded-md">
                        <div className="text-[hsl(var(--text-muted))] text-xs mb-1">Economia</div>
                        <div className="text-[hsl(var(--action-primary))] text-2xl">R$ 42,50</div>
                      </div>
                    </div>
                  ),
                },
                {
                  id: 'week',
                  label: 'Semana',
                  content: (
                    <div className="p-6 bg-[hsl(var(--background-secondary))] rounded-md mt-4">
                      <p className="text-[hsl(var(--text-label))]">
                        Dados da última semana...
                      </p>
                    </div>
                  ),
                },
                {
                  id: 'month',
                  label: 'Mês',
                  content: (
                    <div className="p-6 bg-[hsl(var(--background-secondary))] rounded-md mt-4">
                      <p className="text-[hsl(var(--text-label))]">
                        Dados do mês atual...
                      </p>
                    </div>
                  ),
                },
              ]}
              variant="pills"
            />
          </div>
        </ExampleBlock>
      </Section>

      {/* Exemplo: Configurações */}
      <Section
        title="Exemplo: Painel de Configurações"
        description="Tabs para organizar diferentes seções de configuração."
      >
        <ExampleBlock>
          <div className="bg-[hsl(var(--background-primary))] rounded-md border border-[hsl(var(--border-default))] p-6">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-6">Configurações da Conta</h3>
            
            <DesignSystemTabs
              tabs={[
                {
                  id: 'profile',
                  label: 'Perfil',
                  icon: <User className="w-4 h-4" />,
                  content: (
                    <div className="space-y-4 mt-6">
                      <div>
                        <label className="block text-[hsl(var(--text-emphasis))] mb-2 text-sm">Nome Completo</label>
                        <input 
                          type="text" 
                          placeholder="Seu nome"
                          className="w-full h-12 px-4 rounded-md border border-[hsl(var(--border-default))] bg-[hsl(var(--background-primary))]"
                        />
                      </div>
                      <div>
                        <label className="block text-[hsl(var(--text-emphasis))] mb-2 text-sm">Email</label>
                        <input 
                          type="email" 
                          placeholder="seu@email.com"
                          className="w-full h-12 px-4 rounded-md border border-[hsl(var(--border-default))] bg-[hsl(var(--background-primary))]"
                        />
                      </div>
                    </div>
                  ),
                },
                {
                  id: 'security',
                  label: 'Segurança',
                  icon: <Shield className="w-4 h-4" />,
                  content: (
                    <div className="space-y-4 mt-6">
                      <div className="p-4 bg-[hsl(var(--background-secondary))] rounded-md">
                        <p className="text-[hsl(var(--text-label))] text-sm">
                          Configurações de segurança e privacidade da sua conta.
                        </p>
                      </div>
                    </div>
                  ),
                },
                {
                  id: 'notifications',
                  label: 'Notificações',
                  content: (
                    <div className="space-y-4 mt-6">
                      <div className="p-4 bg-[hsl(var(--background-secondary))] rounded-md">
                        <p className="text-[hsl(var(--text-label))] text-sm">
                          Gerencie suas preferências de notificações.
                        </p>
                      </div>
                    </div>
                  ),
                },
              ]}
              variant="underline"
            />
          </div>
        </ExampleBlock>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para uso de Tabs QUARKS."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <span className="text-2xl">✅</span>
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use para organizar conteúdo relacionado</li>
              <li>• Mantenha labels curtas e claras</li>
              <li>• Use ícones quando melhorar compreensão</li>
              <li>• Limite a 4-7 tabs (máximo)</li>
              <li>• Use underline para navegação principal</li>
              <li>• Use pills para filtros/toggles</li>
              <li>• Indique a tab ativa claramente</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <span className="text-2xl">❌</span>
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não use para navegação entre páginas (use Menu)</li>
              <li>• Não crie tabs com conteúdo não relacionado</li>
              <li>• Não use labels muito longas</li>
              <li>• Não exceda 7 tabs (use Dropdown)</li>
              <li>• Não misture variantes no mesmo componente</li>
              <li>• Não omita a tab ativa inicial</li>
              <li>• Não desabilite a tab ativa</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Tabs vs Accordion */}
      <Section
        title="Tabs vs Accordion vs Dropdown"
        description="Quando usar cada padrão de organização."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Tabs</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Conteúdo em mesmo nível hierárquico
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>✓ Navegação entre seções</li>
              <li>✓ Dashboards com múltiplas visões</li>
              <li>✓ Formulários multi-step</li>
              <li>✓ Filtros de categoria</li>
              <li>✓ Configurações agrupadas</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Accordion</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Conteúdo colapsável e expansível
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>✓ FAQ (Perguntas Frequentes)</li>
              <li>✓ Conteúdo hierárquico</li>
              <li>✓ Detalhes sob demanda</li>
              <li>✓ Economizar espaço vertical</li>
              <li>✓ Mostrar/ocultar seções</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Dropdown</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Seleção única de opção
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>✓ Menus de ações</li>
              <li>✓ Filtros com muitas opções</li>
              <li>✓ Navegação secundária</li>
              <li>✓ Configurações avançadas</li>
              <li>✓ Economizar espaço horizontal</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* API Props */}
      <Section
        title="API / Props"
        description="Propriedades disponíveis para o DesignSystemTabs."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-[hsl(var(--background-primary))]">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-[hsl(var(--text-emphasis))]">Prop</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[hsl(var(--text-emphasis))]">Tipo</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[hsl(var(--text-emphasis))]">Padrão</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[hsl(var(--text-emphasis))]">Descrição</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[hsl(var(--border-default))]">
              <tr>
                <td className="px-6 py-4"><code className="text-xs">tabs</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">TabItem[]</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Array de tabs (obrigatório)</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">defaultTab</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">tabs[0].id</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Tab ativa inicialmente</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">onChange</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">function</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Callback (tabId)</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">variant</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">underline</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">underline | pills</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">fullWidth</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">false</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Largura 100%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <h4 className="text-[hsl(var(--text-emphasis))] mb-3">TabItem Interface</h4>
          <CodeSnippet
            language="tsx"
            code={`interface TabItem {
  id: string;                // ID único
  label: string;             // Label da tab
  icon?: ReactNode;          // Ícone opcional (Lucide)
  content: ReactNode;        // Conteúdo da tab
  disabled?: boolean;        // Desabilitar tab (opcional)
}`}
          />
        </div>
      </Section>
    </DocumentationBlock>
  );
}
