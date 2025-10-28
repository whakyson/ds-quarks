import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { DesignSystemButton } from '../components/DesignSystemButton';
import { DesignSystemCard } from '../components/DesignSystemCard';
import { DesignSystemBadge } from '../components/DesignSystemBadge';
import { DesignSystemProgressBar } from '../components/DesignSystemProgressBar';
import { DesignSystemAvatar } from '../components/DesignSystemAvatar';
import { DesignSystemTabs } from '../components/DesignSystemTabs';
import { 
  Zap, 
  DollarSign, 
  TrendingUp, 
  Sun,
  Download,
  Calendar,
  FileText,
  Settings,
  LogOut,
  Bell,
  ChevronRight,
  Leaf,
  Activity
} from 'lucide-react';

export function PortalClienteSpecimen() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <DocumentationBlock
      title="Portal do Cliente Specimen"
      technicalName="Client Portal Template"
      category="Specimens"
      description="Área do cliente completa com dashboard de consumo, histórico, documentos e configurações."
    >
      <Section title="Preview Completo">
        <ExampleBlock>
          <div className="bg-[hsl(var(--background-primary))] -m-6">
            {/* Top Bar */}
            <header className="bg-[hsl(var(--background-primary))] border-b border-[hsl(var(--border-default))] px-6 py-4">
              <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(var(--action-primary))] to-[hsl(var(--action-primary-hover))] flex items-center justify-center">
                    <Zap className="w-6 h-6 text-[hsl(var(--text-on-primary))]" />
                  </div>
                  <div>
                    <h1 className="text-[hsl(var(--text-emphasis))] font-semibold">QUARKS Portal</h1>
                    <p className="text-xs text-[hsl(var(--text-muted))]">Área do Cliente</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button className="p-2 rounded-lg hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))] relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-[hsl(var(--action-primary))] rounded-full"></span>
                  </button>
                  <DesignSystemAvatar
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=joaosilva"
                    size="sm"
                  />
                  <div className="hidden md:block">
                    <p className="text-sm text-[hsl(var(--text-emphasis))] font-medium">João Silva</p>
                    <p className="text-xs text-[hsl(var(--text-muted))]">joao@email.com</p>
                  </div>
                </div>
              </div>
            </header>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-6 py-8">
              {/* Welcome Section */}
              <div className="mb-8">
                <h2 className="text-3xl text-[hsl(var(--text-emphasis))] mb-2">
                  Olá, João! 👋
                </h2>
                <p className="text-[hsl(var(--text-label))]">
                  Acompanhe a geração e economia do seu sistema solar
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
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
                    <p className="text-sm text-[hsl(var(--text-label))] mb-1">Este Mês</p>
                    <p className="text-2xl text-[hsl(var(--text-emphasis))] font-semibold">458 kWh</p>
                  </div>
                </DesignSystemCard>

                <DesignSystemCard>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-lg bg-[hsl(var(--background-secondary))] dark:bg-[hsl(var(--background-secondary))]/20 flex items-center justify-center">
                        <DollarSign className="w-6 h-6 text-[hsl(var(--action-primary))]" />
                      </div>
                      <DesignSystemBadge variant="success" size="sm">
                        R$ 428
                      </DesignSystemBadge>
                    </div>
                    <p className="text-sm text-[hsl(var(--text-label))] mb-1">Economia</p>
                    <p className="text-2xl text-[hsl(var(--text-emphasis))] font-semibold">95%</p>
                  </div>
                </DesignSystemCard>

                <DesignSystemCard>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-950/30 flex items-center justify-center">
                        <Sun className="w-6 h-6 text-blue-600" />
                      </div>
                      <DesignSystemBadge variant="neutral" size="sm">
                        Online
                      </DesignSystemBadge>
                    </div>
                    <p className="text-sm text-[hsl(var(--text-label))] mb-1">Sistema</p>
                    <p className="text-2xl text-[hsl(var(--text-emphasis))] font-semibold">5.4 kWp</p>
                  </div>
                </DesignSystemCard>

                <DesignSystemCard>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-lg bg-[hsl(var(--background-secondary))] dark:bg-[hsl(var(--background-secondary))]/20 flex items-center justify-center">
                        <Leaf className="w-6 h-6 text-[hsl(var(--action-primary))]" />
                      </div>
                      <DesignSystemBadge variant="success" size="sm">
                        CO₂
                      </DesignSystemBadge>
                    </div>
                    <p className="text-sm text-[hsl(var(--text-label))] mb-1">Evitado</p>
                    <p className="text-2xl text-[hsl(var(--text-emphasis))] font-semibold">2.8 ton</p>
                  </div>
                </DesignSystemCard>
              </div>

              {/* Tabs */}
              <DesignSystemTabs
                tabs={[
                  { id: 'overview', label: 'Visão Geral' },
                  { id: 'history', label: 'Histórico' },
                  { id: 'documents', label: 'Documentos' },
                  { id: 'settings', label: 'Configurações' },
                ]}
                activeTab={activeTab}
                onChange={setActiveTab}
                className="mb-6"
              />

              {/* Tab Content */}
              <div>
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div className="grid lg:grid-cols-3 gap-6">
                      {/* Main Chart */}
                      <DesignSystemCard className="lg:col-span-2">
                        <div className="p-6">
                          <div className="flex items-center justify-between mb-6">
                            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold">Geração dos Últimos 12 Meses</h3>
                            <DesignSystemButton variant="ghost" size="sm" leftIcon={<Download className="w-4 h-4" />}>
                              Exportar
                            </DesignSystemButton>
                          </div>

                          {/* Bar Chart */}
                          <div className="h-64 flex items-end gap-1">
                            {[420, 450, 435, 480, 465, 440, 410, 425, 445, 460, 458, 470].map((value, idx) => (
                              <div
                                key={idx}
                                className="flex-1 bg-gradient-to-t from-[hsl(var(--action-primary))] to-[hsl(var(--quarks-orange-300))] rounded-t-md hover:opacity-80 cursor-pointer transition-opacity"
                                style={{ height: `${(value / 500) * 100}%` }}
                                title={`${value} kWh`}
                              />
                            ))}
                          </div>

                          <div className="flex justify-between mt-3 text-xs text-[hsl(var(--text-muted))]">
                            <span>Jan</span>
                            <span>Dez</span>
                          </div>
                        </div>
                      </DesignSystemCard>

                      {/* Side Info */}
                      <div className="space-y-4">
                        <DesignSystemCard>
                          <div className="p-6">
                            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-4">Status do Sistema</h3>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-[hsl(var(--text-label))]">Operacional</span>
                                <DesignSystemBadge variant="success" size="sm">100%</DesignSystemBadge>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-[hsl(var(--text-label))]">Última Leitura</span>
                                <span className="text-sm text-[hsl(var(--text-emphasis))]">Há 5 min</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-[hsl(var(--text-label))]">Instalação</span>
                                <span className="text-sm text-[hsl(var(--text-emphasis))]">15/03/2024</span>
                              </div>
                            </div>
                          </div>
                        </DesignSystemCard>

                        <DesignSystemCard>
                          <div className="p-6">
                            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-4">ROI Acumulado</h3>
                            <div className="mb-2">
                              <DesignSystemProgressBar value={45} showLabel />
                            </div>
                            <p className="text-sm text-[hsl(var(--text-label))]">
                              Retorno em <strong className="text-[hsl(var(--text-emphasis))]">2.8 anos</strong> (de 5)
                            </p>
                          </div>
                        </DesignSystemCard>
                      </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/20 dark:to-green-900/20 rounded-lg p-6">
                        <p className="text-sm text-[hsl(var(--text-emphasis))] dark:text-[hsl(var(--text-label))] mb-2">Economia Total</p>
                        <p className="text-3xl text-[hsl(var(--action-primary))] font-bold mb-1">R$ 3.856</p>
                        <p className="text-xs text-[hsl(var(--action-primary))]">Desde a instalação</p>
                      </div>

                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/20 rounded-lg p-6">
                        <p className="text-sm text-blue-700 dark:text-blue-300 mb-2">Geração Total</p>
                        <p className="text-3xl text-blue-600 font-bold mb-1">4.124 kWh</p>
                        <p className="text-xs text-blue-600">Últimos 9 meses</p>
                      </div>

                      <div className="bg-gradient-to-br from-[hsl(var(--quarks-orange-50))] to-[hsl(var(--quarks-orange-100))] dark:from-[hsl(var(--action-primary))]/20 dark:to-[hsl(var(--action-primary-hover))]/20 rounded-lg p-6">
                        <p className="text-sm text-orange-700 dark:text-orange-300 mb-2">Próxima Manutenção</p>
                        <p className="text-3xl text-orange-600 font-bold mb-1">6 meses</p>
                        <p className="text-xs text-orange-600">Junho 2025</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* History Tab */}
                {activeTab === 'history' && (
                  <div className="space-y-4">
                    <DesignSystemCard>
                      <div className="p-6">
                        <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-4">Histórico Mensal</h3>
                        
                        <div className="space-y-3">
                          {[
                            { month: 'Outubro 2024', generation: '458 kWh', savings: 'R$ 428', percent: 95 },
                            { month: 'Setembro 2024', generation: '460 kWh', savings: 'R$ 430', percent: 94 },
                            { month: 'Agosto 2024', generation: '445 kWh', savings: 'R$ 415', percent: 95 },
                            { month: 'Julho 2024', generation: '425 kWh', savings: 'R$ 398', percent: 93 },
                          ].map((item, idx) => (
                            <div
                              key={idx}
                              className="flex items-center justify-between p-4 rounded-lg bg-[hsl(var(--background-secondary))] hover:bg-[hsl(var(--background-tertiary))] transition-colors"
                            >
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-lg bg-[hsl(var(--background-primary))] flex items-center justify-center">
                                  <Activity className="w-6 h-6 text-[hsl(var(--action-primary))]" />
                                </div>
                                <div>
                                  <p className="text-[hsl(var(--text-emphasis))] font-medium">{item.month}</p>
                                  <p className="text-sm text-[hsl(var(--text-label))]">
                                    {item.generation} gerados
                                  </p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="text-[hsl(var(--text-emphasis))] font-semibold">{item.savings}</p>
                                <DesignSystemBadge variant="success" size="sm">
                                  {item.percent}% economia
                                </DesignSystemBadge>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </DesignSystemCard>
                  </div>
                )}

                {/* Documents Tab */}
                {activeTab === 'documents' && (
                  <div className="space-y-4">
                    <DesignSystemCard>
                      <div className="p-6">
                        <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-4">Seus Documentos</h3>
                        
                        <div className="space-y-2">
                          {[
                            { name: 'Contrato de Instalação', date: '15/03/2024', type: 'PDF' },
                            { name: 'Laudo Técnico', date: '15/03/2024', type: 'PDF' },
                            { name: 'Certificado de Garantia', date: '20/03/2024', type: 'PDF' },
                            { name: 'Manual do Sistema', date: '15/03/2024', type: 'PDF' },
                            { name: 'Relatório Mensal - Out/24', date: '01/11/2024', type: 'PDF' },
                          ].map((doc, idx) => (
                            <button
                              key={idx}
                              className="w-full flex items-center justify-between p-4 rounded-lg hover:bg-[hsl(var(--background-secondary))] transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-950/30 flex items-center justify-center">
                                  <FileText className="w-5 h-5 text-red-600" />
                                </div>
                                <div className="text-left">
                                  <p className="text-[hsl(var(--text-emphasis))] font-medium">{doc.name}</p>
                                  <p className="text-sm text-[hsl(var(--text-muted))]">{doc.date}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <DesignSystemBadge variant="neutral" size="sm">{doc.type}</DesignSystemBadge>
                                <ChevronRight className="w-5 h-5 text-[hsl(var(--text-muted))]" />
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </DesignSystemCard>
                  </div>
                )}

                {/* Settings Tab */}
                {activeTab === 'settings' && (
                  <div className="grid md:grid-cols-2 gap-6">
                    <DesignSystemCard>
                      <div className="p-6">
                        <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-4">Dados Pessoais</h3>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm text-[hsl(var(--text-label))]">Nome</p>
                            <p className="text-[hsl(var(--text-emphasis))]">João Silva</p>
                          </div>
                          <div>
                            <p className="text-sm text-[hsl(var(--text-label))]">Email</p>
                            <p className="text-[hsl(var(--text-emphasis))]">joao@email.com</p>
                          </div>
                          <div>
                            <p className="text-sm text-[hsl(var(--text-label))]">Telefone</p>
                            <p className="text-[hsl(var(--text-emphasis))]">(11) 99999-9999</p>
                          </div>
                        </div>
                        <DesignSystemButton variant="outline" size="sm" fullWidth className="mt-4">
                          Editar Perfil
                        </DesignSystemButton>
                      </div>
                    </DesignSystemCard>

                    <DesignSystemCard>
                      <div className="p-6">
                        <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-4">Notificações</h3>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[hsl(var(--text-label))]">Relatórios Mensais</span>
                            <DesignSystemBadge variant="success" size="sm">Ativo</DesignSystemBadge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[hsl(var(--text-label))]">Alertas de Manutenção</span>
                            <DesignSystemBadge variant="success" size="sm">Ativo</DesignSystemBadge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-[hsl(var(--text-label))]">Novidades QUARKS</span>
                            <DesignSystemBadge variant="neutral" size="sm">Inativo</DesignSystemBadge>
                          </div>
                        </div>
                        <DesignSystemButton variant="outline" size="sm" fullWidth className="mt-4">
                          Gerenciar Notificações
                        </DesignSystemButton>
                      </div>
                    </DesignSystemCard>

                    <DesignSystemCard className="md:col-span-2">
                      <div className="p-6">
                        <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-4">Outras Opções</h3>
                        <div className="space-y-2">
                          <DesignSystemButton variant="ghost" fullWidth className="justify-start">
                            <Calendar className="w-4 h-4 mr-2" />
                            Agendar Manutenção
                          </DesignSystemButton>
                          <DesignSystemButton variant="ghost" fullWidth className="justify-start">
                            <FileText className="w-4 h-4 mr-2" />
                            Solicitar Suporte
                          </DesignSystemButton>
                          <DesignSystemButton variant="ghost" fullWidth className="justify-start text-red-600 hover:text-red-700">
                            <LogOut className="w-4 h-4 mr-2" />
                            Sair da Conta
                          </DesignSystemButton>
                        </div>
                      </div>
                    </DesignSystemCard>
                  </div>
                )}
              </div>
            </div>
          </div>
        </ExampleBlock>

        <div className="mt-6 bg-[hsl(var(--background-secondary))] rounded-lg p-4">
          <p className="text-sm text-[hsl(var(--text-label))]">
            <strong>Componentes usados:</strong> Tabs, Card, Badge, ProgressBar, Avatar, Button, Charts, Lists
          </p>
        </div>
      </Section>

      <Section title="Seções do Portal">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">Visão Geral</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              Stats de geração, gráfico mensal, status do sistema, ROI
            </p>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">Histórico</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              Lista mensal de geração e economia com badges
            </p>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">Documentos</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              Contratos, laudos, certificados, relatórios para download
            </p>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">Configurações</h3>
            <p className="text-sm text-[hsl(var(--text-label))]">
              Perfil, notificações, agendamentos, suporte
            </p>
          </div>
        </div>
      </Section>
    </DocumentationBlock>
  );
}




