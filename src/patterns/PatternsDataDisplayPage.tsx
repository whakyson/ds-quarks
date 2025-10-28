import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { DesignSystemCard } from '../components/DesignSystemCard';
import { DesignSystemWidget } from '../components/DesignSystemWidget';
import { DesignSystemBadge } from '../components/DesignSystemBadge';
import { DesignSystemProgressBar } from '../components/DesignSystemProgressBar';
import { DesignSystemTable } from '../components/DesignSystemTable';
import { DesignSystemAvatar } from '../components/DesignSystemAvatar';
import { 
  TrendingUp, 
  TrendingDown, 
  Zap, 
  DollarSign, 
  Users, 
  Sun,
  BarChart3,
  Calendar,
  MapPin,
  BarChart2,
  CheckCircle
} from 'lucide-react';

export function PatternsDataDisplayPage() {
  const tableData = [
    {
      id: 1,
      projeto: 'Residencial SP',
      cliente: 'João Silva',
      status: 'Em Andamento',
      potencia: '5.4 kWp',
      valor: 'R$ 28.500',
    },
    {
      id: 2,
      projeto: 'Comercial RJ',
      cliente: 'Empresa XYZ',
      status: 'Concluído',
      potencia: '15.8 kWp',
      valor: 'R$ 85.000',
    },
    {
      id: 3,
      projeto: 'Industrial MG',
      cliente: 'Indústria ABC',
      status: 'Planejamento',
      potencia: '50.0 kWp',
      valor: 'R$ 250.000',
    },
  ];

  const columns = [
    { key: 'projeto', label: 'Projeto' },
    { key: 'cliente', label: 'Cliente' },
    { key: 'status', label: 'Status' },
    { key: 'potencia', label: 'Potência' },
    { key: 'valor', label: 'Valor' },
  ];

  return (
    <DocumentationBlock
      title="Data Display Patterns"
      technicalName="Padrões de Exibição de Dados"
      category="Patterns"
      description="Padrões para apresentar dados, métricas e informações usando Cards, Widgets, Tables e Dashboards QUARKS."
    >
      <Section title="Metrics Dashboard">
        <ExampleBlock>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Métrica 1 */}
            <DesignSystemCard>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-[hsl(var(--quarks-orange-100))] dark:bg-orange-950/30 flex items-center justify-center">
                    <Zap className="w-6 h-6 text-[hsl(var(--action-primary))]" />
                  </div>
                  <DesignSystemBadge variant="success" size="sm">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    12%
                  </DesignSystemBadge>
                </div>
                <div>
                  <p className="text-sm text-[hsl(var(--text-label))] mb-1">Energia Gerada</p>
                  <p className="text-2xl text-[hsl(var(--text-emphasis))] font-semibold">1.854 kWh</p>
                  <p className="text-xs text-[hsl(var(--text-muted))] mt-2">Este mês</p>
                </div>
              </div>
            </DesignSystemCard>

            {/* Métrica 2 */}
            <DesignSystemCard>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-[hsl(var(--background-secondary))] dark:bg-[hsl(var(--background-secondary))]/20 flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-[hsl(var(--action-primary))]" />
                  </div>
                  <DesignSystemBadge variant="success" size="sm">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    8%
                  </DesignSystemBadge>
                </div>
                <div>
                  <p className="text-sm text-[hsl(var(--text-label))] mb-1">Economia Total</p>
                  <p className="text-2xl text-[hsl(var(--text-emphasis))] font-semibold">R$ 2.458</p>
                  <p className="text-xs text-[hsl(var(--text-muted))] mt-2">Este mês</p>
                </div>
              </div>
            </DesignSystemCard>

            {/* Métrica 3 */}
            <DesignSystemCard>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-950/30 flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <DesignSystemBadge variant="primary" size="sm">
                    42
                  </DesignSystemBadge>
                </div>
                <div>
                  <p className="text-sm text-[hsl(var(--text-label))] mb-1">Clientes Ativos</p>
                  <p className="text-2xl text-[hsl(var(--text-emphasis))] font-semibold">156</p>
                  <p className="text-xs text-[hsl(var(--text-muted))] mt-2">Total</p>
                </div>
              </div>
            </DesignSystemCard>

            {/* Métrica 4 */}
            <DesignSystemCard>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-yellow-100 dark:bg-yellow-950/30 flex items-center justify-center">
                    <Sun className="w-6 h-6 text-yellow-600" />
                  </div>
                  <DesignSystemBadge variant="warning" size="sm">
                    <TrendingDown className="w-3 h-3 mr-1" />
                    3%
                  </DesignSystemBadge>
                </div>
                <div>
                  <p className="text-sm text-[hsl(var(--text-label))] mb-1">Projetos Ativos</p>
                  <p className="text-2xl text-[hsl(var(--text-emphasis))] font-semibold">23</p>
                  <p className="text-xs text-[hsl(var(--text-muted))] mt-2">Em andamento</p>
                </div>
              </div>
            </DesignSystemCard>
          </div>
        </ExampleBlock>

        <div className="mt-6 bg-[hsl(var(--background-secondary))] rounded-lg p-4">
          <p className="text-sm text-[hsl(var(--text-label))]">
            <strong>Componentes:</strong> Card, Badge (com ícones de tendência), Ícones coloridos em containers arredondados
          </p>
        </div>
      </Section>

      <Section title="Widgets com Progresso">
        <ExampleBlock>
          <div className="grid md:grid-cols-2 gap-6">
            <DesignSystemWidget
              title="Meta Mensal"
              value="78%"
              subtitle="R$ 156.000 de R$ 200.000"
              icon={<BarChart3 className="w-5 h-5" />}
              trend={{ value: 12, isPositive: true }}
            >
              <div className="mt-4">
                <DesignSystemProgressBar value={78} showLabel />
              </div>
            </DesignSystemWidget>

            <DesignSystemWidget
              title="Instalações do Mês"
              value="12/15"
              subtitle="Faltam 3 instalações"
              icon={<Zap className="w-5 h-5" />}
              trend={{ value: 8, isPositive: true }}
            >
              <div className="mt-4">
                <DesignSystemProgressBar value={80} color="success" showLabel />
              </div>
            </DesignSystemWidget>
          </div>
        </ExampleBlock>
      </Section>

      <Section title="Stats Grid">
        <ExampleBlock>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4">
              <div className="text-3xl text-[hsl(var(--text-emphasis))] font-semibold mb-1">1.2k</div>
              <div className="text-sm text-[hsl(var(--text-label))]">Projetos</div>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl text-[hsl(var(--text-emphasis))] font-semibold mb-1">98%</div>
              <div className="text-sm text-[hsl(var(--text-label))]">Satisfação</div>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl text-[hsl(var(--text-emphasis))] font-semibold mb-1">450+</div>
              <div className="text-sm text-[hsl(var(--text-label))]">Clientes</div>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl text-[hsl(var(--text-emphasis))] font-semibold mb-1">15MW</div>
              <div className="text-sm text-[hsl(var(--text-label))]">Instalados</div>
            </div>
          </div>
        </ExampleBlock>
      </Section>

      <Section title="Projects Table">
        <ExampleBlock>
          <DesignSystemCard>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[hsl(var(--text-emphasis))] font-semibold">Projetos Recentes</h3>
                <DesignSystemBadge variant="neutral">3 projetos</DesignSystemBadge>
              </div>

              <DesignSystemTable
                columns={columns}
                data={tableData}
                renderCell={(row, column) => {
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
                  return row[column.key as keyof typeof row];
                }}
              />
            </div>
          </DesignSystemCard>
        </ExampleBlock>
      </Section>

      <Section title="Client List">
        <ExampleBlock>
          <DesignSystemCard>
            <div className="p-6">
              <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-4">Clientes Ativos</h3>
              
              <div className="space-y-3">
                {[
                  { name: 'João Silva', email: 'joao@email.com', project: 'Residencial SP', status: 'active' },
                  { name: 'Maria Santos', email: 'maria@email.com', project: 'Comercial RJ', status: 'pending' },
                  { name: 'Pedro Costa', email: 'pedro@email.com', project: 'Industrial MG', status: 'active' },
                ].map((client, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-[hsl(var(--background-secondary))] transition-colors"
                  >
                    <DesignSystemAvatar
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${client.name}`}
                      size="md"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[hsl(var(--text-emphasis))] font-medium truncate">{client.name}</p>
                      <p className="text-sm text-[hsl(var(--text-muted))] truncate">{client.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-[hsl(var(--text-label))]">{client.project}</p>
                      <DesignSystemBadge
                        variant={client.status === 'active' ? 'success' : 'warning'}
                        size="sm"
                        className="mt-1"
                      >
                        {client.status === 'active' ? 'Ativo' : 'Pendente'}
                      </DesignSystemBadge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </DesignSystemCard>
        </ExampleBlock>
      </Section>

      <Section title="Activity Timeline">
        <ExampleBlock>
          <DesignSystemCard>
            <div className="p-6">
              <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-4">Atividades Recentes</h3>
              
              <div className="space-y-4">
                {[
                  { 
                    icon: <Zap />, 
                    title: 'Projeto Residencial SP concluído',
                    time: 'Há 2 horas',
                    tint: 'text-[hsl(var(--action-primary))]'
                  },
                  { 
                    icon: <Users />, 
                    title: 'Novo cliente cadastrado',
                    time: 'Há 5 horas',
                    tint: 'text-[hsl(var(--text-emphasis))]'
                  },
                  { 
                    icon: <Calendar />, 
                    title: 'Visita técnica agendada',
                    time: 'Há 1 dia',
                    tint: 'text-[hsl(var(--action-primary))]'
                  },
                  { 
                    icon: <MapPin />, 
                    title: 'Instalação em andamento - RJ',
                    time: 'Há 2 dias',
                    tint: 'text-[hsl(var(--text-label))]'
                  },
                ].map((activity, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className={`w-8 h-8 rounded-full bg-[hsl(var(--background-secondary))] border border-[hsl(var(--border-default))] flex items-center justify-center flex-shrink-0 ${activity.tint}`}>
                      {React.cloneElement(activity.icon, { className: 'w-4 h-4' })}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[hsl(var(--text-emphasis))] text-sm">{activity.title}</p>
                      <p className="text-xs text-[hsl(var(--text-muted))] mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </DesignSystemCard>
        </ExampleBlock>
      </Section>

      <Section title="Diretrizes de Data Display">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-[hsl(var(--action-primary))]" />
              Boas Práticas
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use ícones para identificação rápida</li>
              <li>• Badges para status e categorias</li>
              <li>• Cores semânticas (verde=sucesso, vermelho=erro)</li>
              <li>• Trend badges para mostrar variação</li>
              <li>• Progress bars para metas e progresso</li>
              <li>• Grid responsivo (1/2/4 colunas)</li>
              <li>• Hover states em itens clicáveis</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <BarChart2 className="w-6 h-6 text-[hsl(var(--action-primary))]" />
              Hierarquia Visual
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Valor principal: text-2xl/3xl font-semibold</li>
              <li>• Label: text-sm text-secondary</li>
              <li>• Contexto: text-xs text-tertiary</li>
              <li>• Ícones: w-12 h-12 em containers rounded-lg</li>
              <li>• Espaçamento: p-6 nos cards</li>
              <li>• Gap: gap-4 entre cards, gap-3 em listas</li>
            </ul>
          </div>
        </div>
      </Section>
    </DocumentationBlock>
  );
}



