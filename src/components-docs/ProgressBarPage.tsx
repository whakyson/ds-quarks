import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock, VariantGrid, VariantItem } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemProgressBar } from '../components/DesignSystemProgressBar';

export function ProgressBarPage() {
  return (
    <DocumentationBlock
      title="Progress Bar"
      technicalName="ProgressBar"
      category="Components"
      description="Indicador visual de progresso para tarefas e processos. Progress Bars QUARKS utilizam rounded-full, gradientes laranja e animações suaves."
    >
      {/* Anatomia */}
      <Section
        title="Anatomia"
        description="Estrutura e elementos que compõem o ProgressBar QUARKS."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-8 shadow-sm">
          <div className="space-y-6">
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemProgressBar
                  value={65}
                  label="Instalação do Sistema"
                  showPercentage
                />
              </div>
            </ExampleBlock>

            <div className="pt-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Border-radius:</strong> rounded-full (totalmente arredondado)</li>
                <li>• <strong>Background:</strong> Neutro secundário do Design System</li>
                <li>• <strong>Fill:</strong> Laranja var(--action-primary) ou gradientes</li>
                <li>• <strong>Animation:</strong> Transição suave de 500ms ease-out</li>
                <li>• <strong>Label:</strong> Opcional com porcentagem à direita</li>
                <li>• <strong>Tamanhos:</strong> sm (h-2), md (h-3), lg (h-4)</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Tamanhos */}
      <Section
        title="Tamanhos"
        description="Três alturas para diferentes contextos."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Small (h-2)</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemProgressBar
                  value={75}
                  label="Small Progress"
                  size="sm"
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Medium (h-3) - Padrão</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemProgressBar
                  value={75}
                  label="Medium Progress"
                  size="md"
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Large (h-4)</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemProgressBar
                  value={75}
                  label="Large Progress"
                  size="lg"
                />
              </div>
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemProgressBar value={75} size="sm" />
<DesignSystemProgressBar value={75} size="md" />
<DesignSystemProgressBar value={75} size="lg" />`}
          />
        </div>
      </Section>

      {/* Variantes */}
      <Section
        title="Variantes de Cor"
        description="Quatro variantes visuais com cores diferentes."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Default (Laranja Sólido)</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemProgressBar
                  value={80}
                  label="Default Variant"
                  variant="default"
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Accent (Gradiente Laranja)</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemProgressBar
                  value={80}
                  label="Accent Variant"
                  variant="accent"
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Success (Verde)</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemProgressBar
                  value={100}
                  label="Success - Completo!"
                  variant="success"
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Gradient (Gradiente Multi-tom)</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemProgressBar
                  value={60}
                  label="Gradient Variant"
                  variant="gradient"
                />
              </div>
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemProgressBar value={80} variant="default" />
<DesignSystemProgressBar value={80} variant="accent" />
<DesignSystemProgressBar value={100} variant="success" />
<DesignSystemProgressBar value={60} variant="gradient" />`}
          />
        </div>
      </Section>

      {/* Com e Sem Label */}
      <Section
        title="Labels e Porcentagem"
        description="Controle de exibição de label e porcentagem."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Com Label e Porcentagem</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemProgressBar
                  value={65}
                  label="Instalação de Painéis"
                  showPercentage
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Apenas Porcentagem</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemProgressBar
                  value={45}
                  showPercentage
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Apenas Label</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemProgressBar
                  value={30}
                  label="Conectando Inversor"
                  showPercentage={false}
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Sem Label nem Porcentagem</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemProgressBar
                  value={90}
                  showPercentage={false}
                />
              </div>
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`// Com ambos
<DesignSystemProgressBar 
  value={65} 
  label="Instalação" 
  showPercentage 
/>

// Apenas porcentagem
<DesignSystemProgressBar value={45} showPercentage />

// Apenas label
<DesignSystemProgressBar 
  value={30} 
  label="Conectando" 
  showPercentage={false} 
/>

// Minimalista
<DesignSystemProgressBar value={90} showPercentage={false} />`}
          />
        </div>
      </Section>

      {/* Exemplo: Passos de Instalação */}
      <Section
        title="Exemplo: Processo de Instalação"
        description="Múltiplos progress bars representando etapas."
      >
        <ExampleBlock>
          <div className="w-full max-w-2xl space-y-4">
            <DesignSystemProgressBar
              value={100}
              label="1. Análise do Local"
              variant="success"
            />
            <DesignSystemProgressBar
              value={100}
              label="2. Projeto Técnico"
              variant="success"
            />
            <DesignSystemProgressBar
              value={75}
              label="3. Instalação dos Painéis"
              variant="accent"
            />
            <DesignSystemProgressBar
              value={0}
              label="4. Conexão à Rede"
              variant="default"
            />
            <DesignSystemProgressBar
              value={0}
              label="5. Homologação"
              variant="default"
            />
          </div>
        </ExampleBlock>
      </Section>

      {/* Exemplo: Dashboard */}
      <Section
        title="Exemplo: Dashboard de Métricas"
        description="Progress bars em contexto de dashboard."
      >
        <ExampleBlock>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-6">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Meta Mensal</h4>
              <DesignSystemProgressBar
                value={85}
                label="Vendas"
                variant="accent"
                size="lg"
              />
              <p className="text-sm text-[hsl(var(--text-label))] mt-3">
                85 de 100 sistemas vendidos
              </p>
            </div>

            <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-6">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Capacidade de Produção</h4>
              <DesignSystemProgressBar
                value={62}
                label="Utilização"
                variant="gradient"
                size="lg"
              />
              <p className="text-sm text-[hsl(var(--text-label))] mt-3">
                62% da capacidade total
              </p>
            </div>

            <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-6">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Satisfação do Cliente</h4>
              <DesignSystemProgressBar
                value={96}
                label="NPS Score"
                variant="success"
                size="lg"
              />
              <p className="text-sm text-[hsl(var(--text-label))] mt-3">
                Excelente avaliação!
              </p>
            </div>

            <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-6">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Armazenamento</h4>
              <DesignSystemProgressBar
                value={45}
                label="Disco"
                variant="default"
                size="lg"
              />
              <p className="text-sm text-[hsl(var(--text-label))] mt-3">
                45GB de 100GB utilizados
              </p>
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Exemplo: Múltiplas Barras Comparativas */}
      <Section
        title="Exemplo: Comparação de Dados"
        description="Progress bars para comparar diferentes valores."
      >
        <ExampleBlock>
          <div className="w-full max-w-2xl bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-6">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-6">Geração de Energia por Região</h4>
            <div className="space-y-5">
              <DesignSystemProgressBar
                value={95}
                label="Sudeste"
                variant="accent"
              />
              <DesignSystemProgressBar
                value={78}
                label="Sul"
                variant="accent"
              />
              <DesignSystemProgressBar
                value={65}
                label="Nordeste"
                variant="default"
              />
              <DesignSystemProgressBar
                value={52}
                label="Centro-Oeste"
                variant="default"
              />
              <DesignSystemProgressBar
                value={38}
                label="Norte"
                variant="default"
              />
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para uso do ProgressBar QUARKS."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <span className="text-2xl">✅</span>
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use para processos com progresso mensurável</li>
              <li>• Adicione labels descritivos quando possível</li>
              <li>• Use variant="success" para processos completos</li>
              <li>• Mantenha rounded-full consistente</li>
              <li>• Use gradientes para destaques visuais</li>
              <li>• Mostre porcentagem quando relevante</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <span className="text-2xl">❌</span>
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não use para processos indeterminados (use spinner)</li>
              <li>• Não altere o border-radius</li>
              <li>• Não use valores acima de 100%</li>
              <li>• Não empilhe muitas barras sem espaçamento</li>
              <li>• Não use cores customizadas fora das variantes</li>
              <li>• Não anime manualmente (já tem transição)</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* API Props */}
      <Section
        title="API / Props"
        description="Propriedades disponíveis para o DesignSystemProgressBar."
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
                <td className="px-6 py-4"><code className="text-xs">value</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">number</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Valor atual (obrigatório)
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">max</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">number</td>
                <td className="px-6 py-4"><code className="text-xs">100</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Valor máximo
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">label</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Label opcional
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">showPercentage</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">true</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Exibe porcentagem
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">variant</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">default</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  default | accent | success | gradient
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
