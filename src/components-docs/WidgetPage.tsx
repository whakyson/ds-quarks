import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemWidget } from '../components/DesignSystemWidget';
import { Zap, TrendingUp, Users, Award, DollarSign, ShoppingCart, Eye, Heart, CheckCircle2, XCircle } from 'lucide-react';

export function WidgetPage() {
  return (
    <DocumentationBlock
      title="Widget"
      technicalName="Widget"
      category="Components"
      description="Card especializado para exibição de métricas e KPIs. Widgets QUARKS combinam valores numéricos, ícones, labels e indicadores de tendência em layouts otimizados."
    >
      {/* Anatomia */}
      <Section
        title="Anatomia"
        description="Estrutura e elementos que compõem o Widget QUARKS."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-8 shadow-sm">
          <div className="space-y-6">
            <ExampleBlock>
              <div className="w-full max-w-sm">
                <DesignSystemWidget
                  label="Economia Total"
                  value="R$ 15.240"
                  icon={<DollarSign className="w-6 h-6" />}
                  trend="up"
                  trendValue="+12.5%"
                  variant="default"
                />
              </div>
            </ExampleBlock>

            <div className="pt-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Baseado em:</strong> DesignSystemCard com estrutura otimizada</li>
                <li>• <strong>Valor:</strong> Typography grande e bold (2xl-5xl)</li>
                <li>• <strong>Ícone:</strong> Posicionado estrategicamente por variante</li>
                <li>• <strong>Trend:</strong> Indicador verde (up), vermelho (down), neutro</li>
                <li>• <strong>Sizes:</strong> sm/md/lg afetam tamanho do valor</li>
                <li>• <strong>Variants:</strong> default, accent, gradient, minimal</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Variantes */}
      <Section
        title="Variantes"
        description="Quatro estilos visuais para diferentes contextos."
      >
        <div className="grid md:grid-cols-2 gap-6">
          {/* Default */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Default (Elevado)</h4>
            <DesignSystemWidget
              label="Total de Vendas"
              value="R$ 48.500"
              icon={<ShoppingCart className="w-6 h-6" />}
              trend="up"
              trendValue="+18%"
              variant="default"
            />
          </div>

          {/* Accent */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Accent (Borda Laranja)</h4>
            <DesignSystemWidget
              label="Sistemas Instalados"
              value="124"
              icon={<Zap className="w-6 h-6" />}
              trend="up"
              trendValue="+8"
              variant="accent"
            />
          </div>

          {/* Gradient */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Gradient (Destaque)</h4>
            <DesignSystemWidget
              label="Energia Gerada"
              value="2.450 kWh"
              icon={<Zap className="w-8 h-8" />}
              trend="up"
              trendValue="+24%"
              variant="gradient"
            />
          </div>

          {/* Minimal */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Minimal (Sem Background)</h4>
            <DesignSystemWidget
              label="Taxa de Conversão"
              value="32.5%"
              icon={<TrendingUp className="w-6 h-6" />}
              trend="up"
              trendValue="+4.2%"
              variant="minimal"
            />
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { DesignSystemWidget } from './components/DesignSystemWidget';
import { ShoppingCart } from 'lucide-react';

<DesignSystemWidget
  label="Total de Vendas"
  value="R$ 48.500"
  icon={<ShoppingCart className="w-6 h-6" />}
  trend="up"
  trendValue="+18%"
  variant="default"
/>`}
          />
        </div>
      </Section>

      {/* Tamanhos */}
      <Section
        title="Tamanhos"
        description="Três tamanhos que afetam o typography do valor."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <DesignSystemWidget
            label="Small"
            value="1.2k"
            icon={<Users className="w-5 h-5" />}
            trend="up"
            trendValue="+5%"
            variant="accent"
            size="sm"
          />

          <DesignSystemWidget
            label="Medium (Padrão)"
            value="1.2k"
            icon={<Users className="w-6 h-6" />}
            trend="up"
            trendValue="+5%"
            variant="accent"
            size="md"
          />

          <DesignSystemWidget
            label="Large"
            value="1.2k"
            icon={<Users className="w-7 h-7" />}
            trend="up"
            trendValue="+5%"
            variant="accent"
            size="lg"
          />
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemWidget size="sm" value="1.2k" label="Small" />
<DesignSystemWidget size="md" value="1.2k" label="Medium" />
<DesignSystemWidget size="lg" value="1.2k" label="Large" />`}
          />
        </div>
      </Section>

      {/* Indicadores de Tendência */}
      <Section
        title="Indicadores de Tendência"
        description="Visualização de crescimento, queda ou estabilidade."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <DesignSystemWidget
            label="Crescimento"
            value="R$ 25.800"
            icon={<TrendingUp className="w-6 h-6" />}
            trend="up"
            trendValue="+15.3%"
            variant="default"
          />

          <DesignSystemWidget
            label="Queda"
            value="R$ 18.200"
            icon={<TrendingUp className="w-6 h-6" />}
            trend="down"
            trendValue="-8.1%"
            variant="default"
          />

          <DesignSystemWidget
            label="Estável"
            value="R$ 22.000"
            icon={<TrendingUp className="w-6 h-6" />}
            trend="neutral"
            trendValue="0.0%"
            variant="default"
          />
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`// Crescimento (verde)
<DesignSystemWidget 
  trend="up" 
  trendValue="+15.3%" 
/>

// Queda (vermelho)
<DesignSystemWidget 
  trend="down" 
  trendValue="-8.1%" 
/>

// Estável (neutro)
<DesignSystemWidget 
  trend="neutral" 
  trendValue="0.0%" 
/>`}
          />
        </div>
      </Section>

      {/* Sem Tendência */}
      <Section
        title="Widgets Sem Tendência"
        description="Métricas simples sem indicador de variação."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <DesignSystemWidget
            label="Usuários Ativos"
            value="3.247"
            icon={<Users className="w-6 h-6" />}
            variant="default"
          />

          <DesignSystemWidget
            label="Avaliação Média"
            value="4.8"
            icon={<Award className="w-6 h-6" />}
            variant="accent"
          />

          <DesignSystemWidget
            label="Produtos"
            value="156"
            icon={<ShoppingCart className="w-6 h-6" />}
            variant="minimal"
          />
        </div>
      </Section>

      {/* Exemplo: Dashboard Completo */}
      <Section
        title="Exemplo: Dashboard de Energia Solar"
        description="Grid completo de widgets para um dashboard."
      >
        <ExampleBlock>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <DesignSystemWidget
              label="Energia Gerada Hoje"
              value="45.8 kWh"
              icon={<Zap className="w-6 h-6" />}
              trend="up"
              trendValue="+12%"
              variant="accent"
            />

            <DesignSystemWidget
              label="Economia do Mês"
              value="R$ 1.240"
              icon={<DollarSign className="w-6 h-6" />}
              trend="up"
              trendValue="+8.5%"
              variant="default"
            />

            <DesignSystemWidget
              label="Sistemas Ativos"
              value="87"
              icon={<Eye className="w-6 h-6" />}
              trend="neutral"
              trendValue="0"
              variant="default"
            />

            <DesignSystemWidget
              label="Satisfação"
              value="98%"
              icon={<Heart className="w-6 h-6" />}
              trend="up"
              trendValue="+2%"
              variant="default"
            />
          </div>
        </ExampleBlock>
      </Section>

      {/* Exemplo: KPI Principal com Gradient */}
      <Section
        title="Exemplo: KPI Principal (Gradient)"
        description="Widget gradient para destacar métrica mais importante."
      >
        <ExampleBlock>
          <div className="grid md:grid-cols-2 gap-6">
            <DesignSystemWidget
              label="Receita Anual"
              value="R$ 2.4M"
              icon={<DollarSign className="w-8 h-8" />}
              trend="up"
              trendValue="+32%"
              variant="gradient"
              size="lg"
            />

            <DesignSystemWidget
              label="Meta Atingida"
              value="124%"
              icon={<Award className="w-8 h-8" />}
              trend="up"
              trendValue="+24%"
              variant="gradient"
              size="lg"
            />
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemWidget
  label="Receita Anual"
  value="R$ 2.4M"
  icon={<DollarSign className="w-8 h-8" />}
  trend="up"
  trendValue="+32%"
  variant="gradient"
  size="lg"
/>`}
          />
        </div>
      </Section>

      {/* Exemplo: Grid Minimal */}
      <Section
        title="Exemplo: Grid Minimal (Sidebar)"
        description="Widgets minimal para sidebars ou espaços compactos."
      >
        <ExampleBlock>
          <div className="w-full max-w-sm bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-6 space-y-4">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-4">Estatísticas Rápidas</h3>
            
            <DesignSystemWidget
              label="Visitas Hoje"
              value="1.2k"
              icon={<Eye className="w-5 h-5" />}
              trend="up"
              trendValue="+5%"
              variant="minimal"
              size="sm"
            />

            <div className="border-t border-[hsl(var(--border-default))]" />

            <DesignSystemWidget
              label="Conversões"
              value="48"
              icon={<ShoppingCart className="w-5 h-5" />}
              trend="up"
              trendValue="+12%"
              variant="minimal"
              size="sm"
            />

            <div className="border-t border-[hsl(var(--border-default))]" />

            <DesignSystemWidget
              label="Taxa"
              value="4.2%"
              icon={<TrendingUp className="w-5 h-5" />}
              trend="down"
              trendValue="-0.3%"
              variant="minimal"
              size="sm"
            />
          </div>
        </ExampleBlock>
      </Section>

      {/* Exemplo: Comparativo */}
      <Section
        title="Exemplo: Comparativo Mensal"
        description="Grid de widgets mostrando evolução mensal."
      >
        <ExampleBlock>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="text-sm text-[hsl(var(--text-muted))]">Janeiro</h4>
              <DesignSystemWidget
                label="Vendas"
                value="R$ 42k"
                trend="up"
                trendValue="+8%"
                variant="default"
                size="sm"
              />
            </div>

            <div className="space-y-3">
              <h4 className="text-sm text-[hsl(var(--text-muted))]">Fevereiro</h4>
              <DesignSystemWidget
                label="Vendas"
                value="R$ 38k"
                trend="down"
                trendValue="-9.5%"
                variant="default"
                size="sm"
              />
            </div>

            <div className="space-y-3">
              <h4 className="text-sm text-[hsl(var(--text-muted))]">Março</h4>
              <DesignSystemWidget
                label="Vendas"
                value="R$ 52k"
                trend="up"
                trendValue="+37%"
                variant="accent"
                size="sm"
              />
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para uso do Widget QUARKS."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use para exibir KPIs e métricas importantes</li>
              <li>• Combine ícones que reforcem o significado</li>
              <li>• Use variant="gradient" apenas para destaque principal</li>
              <li>• Adicione trend quando comparar períodos</li>
              <li>• Agrupe widgets relacionados em grids</li>
              <li>• Use variant="minimal" em espaços compactos</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não abuse de widgets gradient (1-2 por tela)</li>
              <li>• Não use para conteúdo que não seja métrica</li>
              <li>• Não omita labels descritivos</li>
              <li>• Não misture tamanhos sem hierarquia clara</li>
              <li>• Não use trend incorretamente (up=verde, down=vermelho)</li>
              <li>• Não sobrecarregue dashboards com muitos widgets</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Composição com Card */}
      <Section
        title="Relação com DesignSystemCard"
        description="Widget é uma especialização de Card otimizada para métricas."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
          <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Diferenças principais:</h4>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-[hsl(var(--text-label))]">
            <div>
              <h5 className="text-[hsl(var(--text-emphasis))] mb-2">DesignSystemCard</h5>
              <ul className="space-y-1">
                <li>• Container genérico flexível</li>
                <li>• Qualquer tipo de conteúdo</li>
                <li>• Layout livre customizável</li>
                <li>• Sem estrutura predefinida</li>
              </ul>
            </div>
            <div>
              <h5 className="text-[hsl(var(--text-emphasis))] mb-2">DesignSystemWidget</h5>
              <ul className="space-y-1">
                <li>• Especializado em métricas</li>
                <li>• Valor numérico + Label + Trend</li>
                <li>• Layout otimizado para KPIs</li>
                <li>• Props específicas (trend, trendValue)</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* API Props */}
      <Section
        title="API / Props"
        description="Propriedades disponíveis para o DesignSystemWidget."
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
                <td className="px-6 py-4"><code className="text-xs">label</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Label da métrica (obrigatório)
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">value</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Valor da métrica (obrigatório)
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">icon</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">ReactNode</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Ícone opcional (Lucide)
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">trend</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  up | down | neutral
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">trendValue</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Valor da tendência (ex: "+15%")
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">variant</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">default</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  default | accent | gradient | minimal
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">size</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">md</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  sm | md | lg
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
    </DocumentationBlock>
  );
}
