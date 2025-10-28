import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { DesignSystemButton } from '../components/DesignSystemButton';
import { DesignSystemBadge } from '../components/DesignSystemBadge';
import { DesignSystemAvatar } from '../components/DesignSystemAvatar';
import { DesignSystemBreadcrumb } from '../components/DesignSystemBreadcrumb';
import { DesignSystemTabs } from '../components/DesignSystemTabs';
import { 
  Menu, 
  X, 
  Home, 
  BarChart3, 
  Settings, 
  Users, 
  FileText, 
  Bell, 
  Search,
  ChevronDown,
  Sun,
  Zap,
  Palette,
  CheckCircle
} from 'lucide-react';

export function PatternsNavigationPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const breadcrumbItems = [
    { label: 'Home', onClick: () => {} },
    { label: 'Projetos', onClick: () => {} },
    { label: 'Residencial SP' },
  ];

  return (
    <DocumentationBlock
      title="Navigation Patterns"
      technicalName="Padrões de Navegação"
      category="Patterns"
      description="Padrões de navegação incluindo headers, sidebars, menus e breadcrumbs para aplicações QUARKS."
    >
      <Section title="Top Navigation Bar">
        <ExampleBlock>
          <nav className="bg-[hsl(var(--background-primary))] border-b border-[hsl(var(--border-default))] px-6 py-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(var(--action-primary))] to-[hsl(var(--action-primary-hover))] flex items-center justify-center">
                  <Zap className="w-6 h-6 text-[hsl(var(--text-on-primary))]" />
                </div>
                <div>
                  <h1 className="text-body font-semibold">QUARKS</h1>
                  <p className="text-caption text-[hsl(var(--text-muted))]">+Energia</p>
                </div>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-6">
                <button className="text-body hover:text-[hsl(var(--action-primary))] transition-colors flex items-center gap-2">
                  <Home className="w-4 h-4" />
                  Início
                </button>
                <button className="text-[hsl(var(--text-label))] hover:text-[hsl(var(--action-primary))] transition-colors flex items-center gap-2">
                  <Sun className="w-4 h-4" />
                  Projetos
                </button>
                <button className="text-[hsl(var(--text-label))] hover:text-[hsl(var(--action-primary))] transition-colors flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Relatórios
                </button>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3">
                <button className="p-2 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))] relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-[hsl(var(--state-error))] rounded-full"></span>
                </button>
                <DesignSystemAvatar
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=user1"
                  size="sm"
                />
                <button className="hidden md:block">
                  <ChevronDown className="w-4 h-4 text-[hsl(var(--text-label))]" />
                </button>
                <button 
                  className="md:hidden p-2 rounded-lg hover:bg-[hsl(var(--background-secondary))]"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div className="md:hidden mt-4 pt-4 border-t border-[hsl(var(--border-default))] space-y-2">
                <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-body flex items-center gap-2">
                  <Home className="w-4 h-4" />
                  Início
                </button>
                <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))] flex items-center gap-2">
                  <Sun className="w-4 h-4" />
                  Projetos
                </button>
                <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))] flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Relatórios
                </button>
              </div>
            )}
          </nav>
        </ExampleBlock>

        <div className="mt-6 bg-[hsl(var(--background-secondary))] rounded-lg p-4">
          <p className="text-body-sm text-[hsl(var(--text-label))]">
            <strong>Componentes:</strong> Avatar, Badge (notification dot), Responsive menu com ícones Lucide
          </p>
        </div>
      </Section>

      <Section title="Sidebar Navigation">
        <ExampleBlock>
          <div className="flex h-[600px] bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] rounded-lg overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-[hsl(var(--background-primary))] border-r border-[hsl(var(--border-default))] flex flex-col">
              {/* Header */}
              <div className="p-6 border-b border-[hsl(var(--border-default))]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(var(--action-primary))] to-[hsl(var(--action-primary-hover))] flex items-center justify-center">
                    <Zap className="w-6 h-6 text-[hsl(var(--text-on-primary))]" />
                  </div>
                  <div>
                    <h2 className="text-body font-semibold">QUARKS</h2>
                    <p className="text-caption text-[hsl(var(--text-muted))]">Design System</p>
                  </div>
                </div>
              </div>

              {/* Navigation Items */}
              <nav className="flex-1 p-4 space-y-1">
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] font-medium">
                  <Home className="w-5 h-5" />
                  Dashboard
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))]">
                  <Sun className="w-5 h-5" />
                  Projetos
                  <DesignSystemBadge variant="primary" className="ml-auto">12</DesignSystemBadge>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))]">
                  <Users className="w-5 h-5" />
                  Clientes
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))]">
                  <FileText className="w-5 h-5" />
                  Documentos
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))]">
                  <BarChart3 className="w-5 h-5" />
                  Relatórios
                </button>
              </nav>

              {/* Footer */}
              <div className="p-4 border-t border-[hsl(var(--border-default))]">
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))]">
                  <Settings className="w-5 h-5" />
                  Configurações
                </button>
                <div className="mt-4 flex items-center gap-3 px-4">
                  <DesignSystemAvatar
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=user2"
                    size="sm"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-body-sm truncate">João Silva</p>
                    <p className="text-xs text-[hsl(var(--text-muted))] truncate">joao@quarks.com</p>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6 bg-[hsl(var(--background-secondary))]">
              <h1 className="text-h4 mb-2">Dashboard</h1>
              <p className="text-body text-[hsl(var(--text-label))]">Conteúdo principal aqui...</p>
            </main>
          </div>
        </ExampleBlock>

        <div className="mt-6 bg-[hsl(var(--background-secondary))] rounded-lg p-4">
          <p className="text-body-sm text-[hsl(var(--text-label))]">
            <strong>Componentes:</strong> Badge (counts), Avatar, Item ativo com bg-[hsl(var(--action-primary))], rounded-lg
          </p>
        </div>
      </Section>

      <Section title="Breadcrumb + Page Header">
        <ExampleBlock>
          <div className="space-y-6">
            {/* Breadcrumb */}
            <DesignSystemBreadcrumb items={breadcrumbItems} showHomeIcon />

            {/* Page Header */}
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-h3 mb-2">Projeto Residencial SP</h1>
                <p className="text-body text-[hsl(var(--text-label))]">
                  Sistema fotovoltaico residencial de 5.4 kWp
                </p>
                <div className="flex items-center gap-3 mt-4">
                  <DesignSystemBadge variant="success">Em Andamento</DesignSystemBadge>
                  <span className="text-body-sm text-[hsl(var(--text-muted))]">
                    Atualizado há 2 horas
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <DesignSystemButton variant="outline">
                  Exportar
                </DesignSystemButton>
                <DesignSystemButton>
                  Editar Projeto
                </DesignSystemButton>
              </div>
            </div>
          </div>
        </ExampleBlock>
      </Section>

      <Section title="Tabs Navigation">
        <ExampleBlock>
          <div>
            <DesignSystemTabs
              tabs={[
                { id: 'overview', label: 'Visão Geral' },
                { id: 'details', label: 'Detalhes Técnicos' },
                { id: 'documents', label: 'Documentos' },
                { id: 'timeline', label: 'Cronograma' },
              ]}
              activeTab={activeTab}
              onChange={setActiveTab}
            />

            <div className="mt-6 p-6 bg-[hsl(var(--background-secondary))] rounded-lg">
              {activeTab === 'overview' && (
                <div>
                  <h3 className="text-h6 mb-2">Visão Geral</h3>
                  <p className="text-body-sm text-[hsl(var(--text-label))]">Informações principais do projeto...</p>
                </div>
              )}
              {activeTab === 'details' && (
                <div>
                  <h3 className="text-h6 mb-2">Detalhes Técnicos</h3>
                  <p className="text-body-sm text-[hsl(var(--text-label))]">Especificações técnicas do sistema...</p>
                </div>
              )}
              {activeTab === 'documents' && (
                <div>
                  <h3 className="text-h6 mb-2">Documentos</h3>
                  <p className="text-body-sm text-[hsl(var(--text-label))]">Contratos, laudos e certificados...</p>
                </div>
              )}
              {activeTab === 'timeline' && (
                <div>
                  <h3 className="text-h6 mb-2">Cronograma</h3>
                  <p className="text-body-sm text-[hsl(var(--text-label))]">Linha do tempo do projeto...</p>
                </div>
              )}
            </div>
          </div>
        </ExampleBlock>
      </Section>

      <Section title="Diretrizes de Navegação">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6">
            <div className="flex items-center gap-2 mb-3 text-body font-semibold">
              <CheckCircle className="w-6 h-6 text-[hsl(var(--action-primary))]" />
              Boas Práticas
            </div>
            <ul className="space-y-2 text-body-sm text-[hsl(var(--text-label))] list-disc list-inside">
              <li>Mantenha o item ativo visível e destacado</li>
              <li>Use ícones para reconhecimento rápido</li>
              <li>Aplique badges para contagens e status</li>
              <li>Inclua breadcrumbs para contexto hierárquico</li>
              <li>Planeje mobile-first com menu hambúrguer</li>
              <li>Limite o menu principal a sete itens</li>
              <li>Garanta estados de foco e hover em todos os links</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6">
            <div className="flex items-center gap-2 mb-3 text-body font-semibold">
              <Palette className="w-6 h-6 text-[hsl(var(--action-primary))]" />
              Visual
            </div>
            <ul className="space-y-2 text-body-sm text-[hsl(var(--text-label))] list-disc list-inside">
              <li>Sidebar com largura de 256px e itens arredondados</li>
              <li>Topbar com padding de 24px e borda inferior discreta</li>
              <li>Item ativo com bg primário e texto sobreposto</li>
              <li>Hover usando fundo secundário e cor primária</li>
              <li>Ícones 20px alinhados com espaçamento de 12px</li>
              <li>Avatar e ações posicionados no rodapé da sidebar</li>
            </ul>
          </div>
        </div>
      </Section>
    </DocumentationBlock>
  );
}



