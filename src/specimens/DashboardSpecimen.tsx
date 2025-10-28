import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { DesignSystemButton } from '../components/DesignSystemButton';
import { DesignSystemCard } from '../components/DesignSystemCard';
import { DesignSystemWidget } from '../components/DesignSystemWidget';
import { DesignSystemBadge } from '../components/DesignSystemBadge';
import { DesignSystemProgressBar } from '../components/DesignSystemProgressBar';
import { DesignSystemTable } from '../components/DesignSystemTable';
import { DesignSystemAvatar } from '../components/DesignSystemAvatar';
import { DesignSystemTabs } from '../components/DesignSystemTabs';
import { 
  Zap, 
  DollarSign, 
  TrendingUp, 
  Sun,
  Bell,
  Search,
  Settings,
  Home,
  BarChart3,
  Users,
  FileText,
  Calendar,
  Download,
  Filter,
  ChevronDown
} from 'lucide-react';

export function DashboardSpecimen() {
  const [activeTab, setActiveTab] = useState('overview');

  const projectsData = [
    {
      id: 1,
      client: 'João Silva',
      project: 'Residencial SP',
      power: '5.4 kWp',
      status: 'Em Andamento',
      progress: 75,
    },
    {
      id: 2,
      client: 'Maria Santos',
      project: 'Comercial RJ',
      power: '15.8 kWp',
      status: 'Planejamento',
      progress: 30,
    },
    {
      id: 3,
      client: 'Pedro Costa',
      project: 'Industrial MG',
      power: '50.0 kWp',
      status: 'Concluído',
      progress: 100,
    },
  ];

  const columns = [
    { key: 'client', label: 'Cliente' },
    { key: 'project', label: 'Projeto' },
    { key: 'power', label: 'Potência' },
    { key: 'status', label: 'Status' },
    { key: 'progress', label: 'Progresso' },
  ];

  return (
    <DocumentationBlock
      title="Dashboard Specimen"
      technicalName="Solar Dashboard Template"
      category="Specimens"
      description="Dashboard completo de gestão de projetos solares com sidebar, métricas, gráficos e tabelas."
    >
      <Section title="Preview Completo">
        <ExampleBlock>
          <div className="flex h-[900px] bg-[hsl(var(--background-secondary))] -m-6 overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-[hsl(var(--background-primary))] border-r border-[hsl(var(--border-default))] flex flex-col">
              {/* Logo */}
              <div className="p-6 border-b border-[hsl(var(--border-default))]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(var(--action-primary))] to-[hsl(var(--action-primary-hover))] flex items-center justify-center">
                    <Zap className="w-6 h-6 text-[hsl(var(--text-on-primary))]" />
                  </div>
                  <div>
                    <h2 className="text-[hsl(var(--text-emphasis))] font-semibold">QUARKS</h2>
                    <p className="text-xs text-[hsl(var(--text-muted))]">Dashboard Solar</p>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] font-medium">
                  <Home className="w-5 h-5" />
                  Dashboard
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))]">
                  <Sun className="w-5 h-5" />
                  Projetos
                  <DesignSystemBadge variant="primary" size="sm" className="ml-auto">12</DesignSystemBadge>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))]">
                  <Users className="w-5 h-5" />
                  Clientes
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))]">
                  <FileText className="w-5 h-5" />
                  Propostas
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))]">
                  <BarChart3 className="w-5 h-5" />
                  Relatórios
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))]">
                  <Calendar className="w-5 h-5" />
                  Agenda
                </button>
              </nav>

              {/* Footer */}
              <div className="p-4 border-t border-[hsl(var(--border-default))]">
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))] mb-4">
                  <Settings className="w-5 h-5" />
                  Configurações
                </button>
                <div className="flex items-center gap-3 px-4">
                  <DesignSystemAvatar
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin"
                    size="sm"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[hsl(var(--text-emphasis))] truncate">Admin QUARKS</p>
                    <p className="text-xs text-[hsl(var(--text-muted))] truncate">admin@quarks.com</p>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
              {/* Top Bar */}
              <header className="bg-[hsl(var(--background-primary))] border-b border-[hsl(var(--border-default))] px-6 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-[hsl(var(--text-emphasis))] text-2xl">Dashboard</h1>
                    <p className="text-sm text-[hsl(var(--text-label))]">Visão geral dos seus projetos</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button className="p-2 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))]">
                      <Search className="w-5 h-5" />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))] relative">
                      <Bell className="w-5 h-5" />
                      <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>
                    <DesignSystemButton size="sm" leftIcon={<Download className="w-4 h-4" />}>
                      Exportar
                    </DesignSystemButton>
                  </div>
                </div>
              </header>

              {/* Content Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* KPIs */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <DesignSystemWidget
                    title="Energia Gerada"
                    value="2.548 kWh"
                    subtitle="Este mês"
                    icon={<Zap className="w-5 h-5" />}
                    trend={{ value: 12.5, isPositive: true }}
                  />
                  <DesignSystemWidget
                    title="Economia Total"
                    value="R$ 3.254"
                    subtitle="Este mês"
                    icon={<DollarSign className="w-5 h-5" />}
                    trend={{ value: 8.2, isPositive: true }}
                  />
                  <DesignSystemWidget
                    title="Projetos Ativos"
                    value="23"
                    subtitle="Em andamento"
                    icon={<Sun className="w-5 h-5" />}
                    trend={{ value: 3, isPositive: false }}
                  />
                  <DesignSystemWidget
                    title="Taxa de Sucesso"
                    value="98.5%"
                    subtitle="Satisfação"
                    icon={<TrendingUp className="w-5 h-5" />}
                    trend={{ value: 2.1, isPositive: true }}
                  />
                </div>

                {/* Charts Row */}
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Chart 1 - Monthly Generation */}
                  <DesignSystemCard>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-[hsl(var(--text-emphasis))] font-semibold">Geração Mensal (kWh)</h3>
                        <DesignSystemBadge variant="success" size="sm">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          +12%
                        </DesignSystemBadge>
                      </div>

                      {/* Simple Bar Chart */}
                      <div className="h-48 flex items-end gap-2">
                        {[45, 52, 58, 65, 72, 68, 80, 85, 78, 88, 92, 95].map((height, idx) => (
                          <div
                            key={idx}
                            className="flex-1 bg-gradient-to-t from-[hsl(var(--action-primary))] to-[hsl(var(--quarks-orange-300))] rounded-t-lg transition-all hover:opacity-80 cursor-pointer"
                            style={{ height: `${height}%` }}
                            title={`${height}%`}
                          />
                        ))}
                      </div>

                      <div className="flex justify-between mt-2 text-xs text-[hsl(var(--text-muted))]">
                        <span>Jan</span>
                        <span>Dez</span>
                      </div>
                    </div>
                  </DesignSystemCard>

                  {/* Chart 2 - Project Types */}
                  <DesignSystemCard>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-[hsl(var(--text-emphasis))] font-semibold">Projetos por Tipo</h3>
                        <button className="text-sm text-[hsl(var(--text-label))] hover:text-[hsl(var(--action-primary))] flex items-center gap-1">
                          <Filter className="w-4 h-4" />
                          Filtrar
                        </button>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-[hsl(var(--text-label))]">Residencial</span>
                            <span className="text-sm text-[hsl(var(--text-emphasis))] font-medium">65% (42 projetos)</span>
                          </div>
                          <DesignSystemProgressBar value={65} />
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-[hsl(var(--text-label))]">Comercial</span>
                            <span className="text-sm text-[hsl(var(--text-emphasis))] font-medium">25% (16 projetos)</span>
                          </div>
                          <DesignSystemProgressBar value={25} color="success" />
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-[hsl(var(--text-label))]">Industrial</span>
                            <span className="text-sm text-[hsl(var(--text-emphasis))] font-medium">10% (7 projetos)</span>
                          </div>
                          <DesignSystemProgressBar value={10} color="info" />
                        </div>
                      </div>
                    </div>
                  </DesignSystemCard>
                </div>

                {/* Projects Table with Tabs */}
                <DesignSystemCard>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-[hsl(var(--text-emphasis))] font-semibold">Projetos Recentes</h3>
                      <DesignSystemButton variant="ghost" size="sm">
                        Ver Todos
                      </DesignSystemButton>
                    </div>

                    <DesignSystemTabs
                      tabs={[
                        { id: 'overview', label: 'Todos' },
                        { id: 'progress', label: 'Em Andamento' },
                        { id: 'completed', label: 'Concluídos' },
                      ]}
                      activeTab={activeTab}
                      onChange={setActiveTab}
                      className="mb-4"
                    />

                    <DesignSystemTable
                      columns={columns}
                      data={projectsData}
                      renderCell={(row, column) => {
                        if (column.key === 'client') {
                          return (
                            <div className="flex items-center gap-2">
                              <DesignSystemAvatar
                                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${row.client}`}
                                size="sm"
                              />
                              <span>{row.client}</span>
                            </div>
                          );
                        }
                        if (column.key === 'status') {
                          const variants: Record<string, 'success' | 'warning' | 'neutral'> = {
                            'Concluído': 'success',
                            'Em Andamento': 'warning',
                            'Planejamento': 'neutral',
                          };
                          return (
                            <DesignSystemBadge variant={variants[row.status]} size="sm">
                              {row.status}
                            </DesignSystemBadge>
                          );
                        }
                        if (column.key === 'progress') {
                          return (
                            <div className="min-w-[120px]">
                              <DesignSystemProgressBar value={row.progress} size="sm" showLabel />
                            </div>
                          );
                        }
                        return row[column.key as keyof typeof row];
                      }}
                    />
                  </div>
                </DesignSystemCard>

                {/* Bottom Row - Quick Actions */}
                <div className="grid md:grid-cols-2 gap-6">
                  <DesignSystemCard>
                    <div className="p-6">
                      <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-4">Próximas Atividades</h3>
                      <div className="space-y-3">
                        {[
                          { title: 'Visita técnica - Residencial SP', time: 'Hoje, 14:00' },
                          { title: 'Reunião com cliente - Comercial RJ', time: 'Amanhã, 10:00' },
                          { title: 'Instalação - Industrial MG', time: '15/11, 08:00' },
                        ].map((activity, idx) => (
                          <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-[hsl(var(--background-secondary))]">
                            <div className="w-2 h-2 rounded-full bg-[hsl(var(--action-primary))]"></div>
                            <div className="flex-1">
                              <p className="text-sm text-[hsl(var(--text-emphasis))]">{activity.title}</p>
                              <p className="text-xs text-[hsl(var(--text-muted))]">{activity.time}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <DesignSystemButton variant="outline" size="sm" fullWidth className="mt-4">
                        Ver Agenda Completa
                      </DesignSystemButton>
                    </div>
                  </DesignSystemCard>

                  <DesignSystemCard>
                    <div className="p-6">
                      <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-4">Estatísticas Rápidas</h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[hsl(var(--text-label))]">Taxa de Conversão</span>
                          <span className="text-[hsl(var(--text-emphasis))] font-semibold">78%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[hsl(var(--text-label))]">Tempo Médio Instalação</span>
                          <span className="text-[hsl(var(--text-emphasis))] font-semibold">3.5 dias</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[hsl(var(--text-label))]">NPS Score</span>
                          <span className="text-[hsl(var(--text-emphasis))] font-semibold">92</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-[hsl(var(--text-label))]">Potência Total Instalada</span>
                          <span className="text-[hsl(var(--text-emphasis))] font-semibold">15.8 MW</span>
                        </div>
                      </div>
                    </div>
                  </DesignSystemCard>
                </div>
              </div>
            </main>
          </div>
        </ExampleBlock>

        <div className="mt-6 bg-[hsl(var(--background-secondary))] rounded-lg p-4">
          <p className="text-sm text-[hsl(var(--text-label))]">
            <strong>Componentes usados:</strong> Widget, Card, Badge, ProgressBar, Table, Avatar, Tabs, Button, Sidebar Navigation
          </p>
        </div>
      </Section>

      <Section title="Estrutura do Dashboard">
        <div className="space-y-4">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">Sidebar (w-64)</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              Logo, navegação principal (6 itens), settings, avatar do usuário
            </p>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">Top Bar</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              Título da página, search, notificações, botão de exportar
            </p>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">KPIs (4 Widgets)</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              Grid 1/2/4 colunas: Energia, Economia, Projetos, Taxa de Sucesso
            </p>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">Charts (2 Cards)</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              Bar chart de geração mensal + Progress bars de tipos de projeto
            </p>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">Projects Table</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              Tabela com Tabs, avatares, badges de status, progress bars
            </p>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">Bottom Cards (2)</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              Próximas atividades + Estatísticas rápidas
            </p>
          </div>
        </div>
      </Section>
    </DocumentationBlock>
  );
}




