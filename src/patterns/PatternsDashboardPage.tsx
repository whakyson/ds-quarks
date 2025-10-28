import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { DesignSystemCard } from '../components/DesignSystemCard';
import { DesignSystemWidget } from '../components/DesignSystemWidget';
import { DesignSystemBadge } from '../components/DesignSystemBadge';
import { DesignSystemProgressBar } from '../components/DesignSystemProgressBar';
import { DesignSystemTabs } from '../components/DesignSystemTabs';
import { DesignSystemAvatar } from '../components/DesignSystemAvatar';
import { DesignSystemButton } from '../components/DesignSystemButton';
import { 
  Zap, 
  DollarSign, 
  TrendingUp, 
  Sun, 
  Download,
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  Target,
  Layout
} from 'lucide-react';

export function PatternsDashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <DocumentationBlock
      title="Dashboard Patterns"
      technicalName="Padrões de Dashboard"
      category="Patterns"
      description="Layouts completos de dashboard com KPIs, gráficos, tabelas e widgets para aplicações QUARKS."
    >
      <Section title="Executive Dashboard">
        <ExampleBlock>
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-[hsl(var(--text-emphasis))] text-2xl mb-1">Dashboard</h1>
                <p className="text-[hsl(var(--text-label))] text-sm">
                  Visão geral dos seus projetos de energia solar
                </p>
              </div>
              <div className="flex gap-2">
                <DesignSystemButton variant="outline" size="sm" leftIcon={<Download className="w-4 h-4" />}>
                  Exportar
                </DesignSystemButton>
                <DesignSystemButton size="sm" leftIcon={<Calendar className="w-4 h-4" />}>
                  Este Mês
                </DesignSystemButton>
              </div>
            </div>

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
              {/* Chart 1 */}
              <DesignSystemCard>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[hsl(var(--text-emphasis))] font-semibold">Geração Mensal</h3>
                    <DesignSystemBadge variant="success" size="sm">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      +12%
                    </DesignSystemBadge>
                  </div>
                  
                  {/* Simulated Chart */}
                  <div className="h-48 flex items-end gap-2">
                    {[45, 62, 58, 75, 82, 68, 90, 85, 78, 88, 92, 95].map((height, idx) => (
                      <div
                        key={idx}
                        className="flex-1 bg-gradient-to-t from-[hsl(var(--action-primary))] to-[hsl(var(--quarks-orange-300))] rounded-t-lg transition-all hover:opacity-80"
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

              {/* Chart 2 */}
              <DesignSystemCard>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[hsl(var(--text-emphasis))] font-semibold">Performance por Tipo</h3>
                    <DesignSystemButton variant="ghost" size="sm">Ver Mais</DesignSystemButton>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-[hsl(var(--text-label))]">Residencial</span>
                        <span className="text-sm text-[hsl(var(--text-emphasis))] font-medium">65%</span>
                      </div>
                      <DesignSystemProgressBar value={65} />
                    </div>
                    
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-[hsl(var(--text-label))]">Comercial</span>
                        <span className="text-sm text-[hsl(var(--text-emphasis))] font-medium">25%</span>
                      </div>
                      <DesignSystemProgressBar value={25} color="success" />
                    </div>
                    
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-[hsl(var(--text-label))]">Industrial</span>
                        <span className="text-sm text-[hsl(var(--text-emphasis))] font-medium">10%</span>
                      </div>
                      <DesignSystemProgressBar value={10} color="info" />
                    </div>
                  </div>
                </div>
              </DesignSystemCard>
            </div>

            {/* Bottom Row */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Recent Projects */}
              <DesignSystemCard className="lg:col-span-2">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[hsl(var(--text-emphasis))] font-semibold">Projetos Recentes</h3>
                    <DesignSystemButton variant="ghost" size="sm">Ver Todos</DesignSystemButton>
                  </div>
                  
                  <div className="space-y-3">
                    {[
                      { name: 'Residencial SP', client: 'João Silva', status: 'active', progress: 75 },
                      { name: 'Comercial RJ', client: 'Empresa XYZ', status: 'active', progress: 45 },
                      { name: 'Industrial MG', client: 'Indústria ABC', status: 'planning', progress: 20 },
                    ].map((project, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-lg bg-[hsl(var(--background-secondary))] hover:bg-[hsl(var(--background-tertiary))] transition-colors"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <DesignSystemAvatar
                              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${project.client}`}
                              size="sm"
                            />
                            <div>
                              <p className="text-[hsl(var(--text-emphasis))] font-medium text-sm">{project.name}</p>
                              <p className="text-xs text-[hsl(var(--text-muted))]">{project.client}</p>
                            </div>
                          </div>
                          <DesignSystemBadge
                            variant={project.status === 'active' ? 'warning' : 'neutral'}
                            size="sm"
                          >
                            {project.status === 'active' ? 'Em Andamento' : 'Planejamento'}
                          </DesignSystemBadge>
                        </div>
                        <DesignSystemProgressBar value={project.progress} size="sm" showLabel />
                      </div>
                    ))}
                  </div>
                </div>
              </DesignSystemCard>

              {/* Quick Stats */}
              <DesignSystemCard>
                <div className="p-6">
                  <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-4">Status Geral</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[hsl(var(--background-secondary))] dark:bg-[hsl(var(--background-secondary))]/20 flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-[hsl(var(--action-primary))]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-2xl text-[hsl(var(--text-emphasis))] font-semibold">42</p>
                        <p className="text-xs text-[hsl(var(--text-label))]">Concluídos</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[hsl(var(--quarks-orange-100))] dark:bg-orange-950/30 flex items-center justify-center">
                        <Clock className="w-5 h-5 text-[hsl(var(--action-primary))]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-2xl text-[hsl(var(--text-emphasis))] font-semibold">23</p>
                        <p className="text-xs text-[hsl(var(--text-label))]">Em Andamento</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-950/30 flex items-center justify-center">
                        <AlertCircle className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-2xl text-[hsl(var(--text-emphasis))] font-semibold">8</p>
                        <p className="text-xs text-[hsl(var(--text-label))]">Planejamento</p>
                      </div>
                    </div>
                  </div>
                </div>
              </DesignSystemCard>
            </div>
          </div>
        </ExampleBlock>

        <div className="mt-6 bg-[hsl(var(--background-secondary))] rounded-lg p-4">
          <p className="text-sm text-[hsl(var(--text-label))]">
            <strong>Componentes:</strong> Widget, Card, Badge, ProgressBar, Avatar, Button
          </p>
        </div>
      </Section>

      <Section title="Analytics Dashboard with Tabs">
        <ExampleBlock>
          <DesignSystemCard>
            <div className="p-6">
              <h2 className="text-[hsl(var(--text-emphasis))] text-xl mb-4">Analytics</h2>
              
              <DesignSystemTabs
                tabs={[
                  { id: 'overview', label: 'Visão Geral' },
                  { id: 'performance', label: 'Performance' },
                  { id: 'clients', label: 'Clientes' },
                ]}
                activeTab={activeTab}
                onChange={setActiveTab}
              />

              <div className="mt-6">
                {activeTab === 'overview' && (
                  <div className="grid md:grid-cols-3 gap-4">
                    <DesignSystemCard variant="outlined">
                      <div className="p-4 text-center">
                        <p className="text-3xl text-[hsl(var(--text-emphasis))] font-semibold mb-1">1.854</p>
                        <p className="text-sm text-[hsl(var(--text-label))]">Total de Projetos</p>
                      </div>
                    </DesignSystemCard>
                    <DesignSystemCard variant="outlined">
                      <div className="p-4 text-center">
                        <p className="text-3xl text-[hsl(var(--text-emphasis))] font-semibold mb-1">R$ 4.2M</p>
                        <p className="text-sm text-[hsl(var(--text-label))]">Receita Total</p>
                      </div>
                    </DesignSystemCard>
                    <DesignSystemCard variant="outlined">
                      <div className="p-4 text-center">
                        <p className="text-3xl text-[hsl(var(--text-emphasis))] font-semibold mb-1">98.5%</p>
                        <p className="text-sm text-[hsl(var(--text-label))]">Satisfação</p>
                      </div>
                    </DesignSystemCard>
                  </div>
                )}
                
                {activeTab === 'performance' && (
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-[hsl(var(--text-label))]">Eficiência Operacional</span>
                        <span className="text-sm text-[hsl(var(--text-emphasis))] font-medium">92%</span>
                      </div>
                      <DesignSystemProgressBar value={92} color="success" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-[hsl(var(--text-label))]">Taxa de Conversão</span>
                        <span className="text-sm text-[hsl(var(--text-emphasis))] font-medium">78%</span>
                      </div>
                      <DesignSystemProgressBar value={78} />
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-[hsl(var(--text-label))]">NPS Score</span>
                        <span className="text-sm text-[hsl(var(--text-emphasis))] font-medium">85%</span>
                      </div>
                      <DesignSystemProgressBar value={85} color="info" />
                    </div>
                  </div>
                )}
                
                {activeTab === 'clients' && (
                  <div className="text-center py-8 text-[hsl(var(--text-label))]">
                    Informações de clientes...
                  </div>
                )}
              </div>
            </div>
          </DesignSystemCard>
        </ExampleBlock>
      </Section>

      <Section title="Diretrizes de Dashboard">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <Layout className="w-6 h-6 text-[hsl(var(--action-primary))]" />
              Layout
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• KPIs no topo (4 colunas em desktop)</li>
              <li>• Charts em 2 colunas (lg:grid-cols-2)</li>
              <li>• Tabelas ocupam 2/3 da largura</li>
              <li>• Sidebar de stats em 1/3</li>
              <li>• Espaçamento: gap-6 entre seções</li>
              <li>• Responsive: 1 coluna em mobile</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <Target className="w-6 h-6 text-[hsl(var(--action-primary))]" />
              Conteúdo
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Widgets para KPIs principais</li>
              <li>• Cards para charts e tabelas</li>
              <li>• Badges para trends e status</li>
              <li>• ProgressBar para metas</li>
              <li>• Avatars em listas de clientes</li>
              <li>• Tabs para organizar conteúdo</li>
            </ul>
          </div>
        </div>
      </Section>
    </DocumentationBlock>
  );
}



