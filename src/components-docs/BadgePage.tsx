import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock, VariantGrid, VariantItem } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemBadge } from '../components/DesignSystemBadge';
import { Check, X, AlertCircle, Info, Zap, Star, CheckCircle2, XCircle } from 'lucide-react';

export function BadgePage() {
  return (
    <DocumentationBlock
      title="Badge"
      technicalName="Badge"
      category="Components"
      description="Indicador visual compacto para status, categorias e labels. Badges QUARKS utilizam rounded-full, variantes semânticas e a cor laranja var(--action-primary) para destaque."
    >
      {/* Anatomia */}
      <Section
        title="Anatomia"
        description="Estrutura e elementos que compõem o Badge QUARKS."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-8 shadow-sm">
          <div className="space-y-6">
            <div className="flex items-center justify-center gap-4">
              <DesignSystemBadge variant="accent" size="lg">
                Badge Label
              </DesignSystemBadge>
            </div>

            <div className="pt-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Border-radius:</strong> rounded-full (totalmente arredondado)</li>
                <li>• <strong>Tamanhos:</strong> sm (px-2 py-0.5), md (px-3 py-1), lg (px-4 py-1.5)</li>
                <li>• <strong>Cor accent:</strong> var(--action-primary) background com texto branco</li>
                <li>• <strong>Semânticas:</strong> success (verde), warning (amarelo), error (vermelho), info (azul)</li>
                <li>• <strong>Peso:</strong> font-semibold para melhor legibilidade</li>
                <li>• <strong>Display:</strong> inline-flex para alinhar com texto</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Variantes */}
      <Section
        title="Variantes Semânticas"
        description="Seis variantes para diferentes contextos e significados."
      >
        <VariantGrid columns={3}>
          <VariantItem label="Default" description="Neutro, informativo">
            <DesignSystemBadge variant="default">Default</DesignSystemBadge>
          </VariantItem>

          <VariantItem label="Success" description="Sucesso, confirmação">
            <DesignSystemBadge variant="success">Success</DesignSystemBadge>
          </VariantItem>

          <VariantItem label="Warning" description="Atenção, alerta">
            <DesignSystemBadge variant="warning">Warning</DesignSystemBadge>
          </VariantItem>

          <VariantItem label="Error" description="Erro, falha">
            <DesignSystemBadge variant="error">Error</DesignSystemBadge>
          </VariantItem>

          <VariantItem label="Info" description="Informação adicional">
            <DesignSystemBadge variant="info">Info</DesignSystemBadge>
          </VariantItem>

          <VariantItem label="Accent" description="Destaque laranja QUARKS">
            <DesignSystemBadge variant="accent">Accent</DesignSystemBadge>
          </VariantItem>
        </VariantGrid>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { DesignSystemBadge } from './components/DesignSystemBadge';

<DesignSystemBadge variant="default">Default</DesignSystemBadge>
<DesignSystemBadge variant="success">Success</DesignSystemBadge>
<DesignSystemBadge variant="warning">Warning</DesignSystemBadge>
<DesignSystemBadge variant="error">Error</DesignSystemBadge>
<DesignSystemBadge variant="info">Info</DesignSystemBadge>
<DesignSystemBadge variant="accent">Accent</DesignSystemBadge>`}
          />
        </div>
      </Section>

      {/* Tamanhos */}
      <Section
        title="Tamanhos"
        description="Três tamanhos para diferentes hierarquias."
      >
        <div className="space-y-6">
          <ExampleBlock>
            <div className="flex items-center gap-4">
              <DesignSystemBadge variant="accent" size="sm">Small</DesignSystemBadge>
              <DesignSystemBadge variant="accent" size="md">Medium</DesignSystemBadge>
              <DesignSystemBadge variant="accent" size="lg">Large</DesignSystemBadge>
            </div>
          </ExampleBlock>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-2 text-sm">Small</h4>
              <p className="text-xs text-[hsl(var(--text-label))] mb-3">px-2 py-0.5 text-xs</p>
              <DesignSystemBadge size="sm">Badge</DesignSystemBadge>
            </div>

            <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-2 text-sm">Medium (Padrão)</h4>
              <p className="text-xs text-[hsl(var(--text-label))] mb-3">px-3 py-1 text-sm</p>
              <DesignSystemBadge size="md">Badge</DesignSystemBadge>
            </div>

            <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-2 text-sm">Large</h4>
              <p className="text-xs text-[hsl(var(--text-label))] mb-3">px-4 py-1.5 text-base</p>
              <DesignSystemBadge size="lg">Badge</DesignSystemBadge>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemBadge size="sm">Small</DesignSystemBadge>
<DesignSystemBadge size="md">Medium</DesignSystemBadge>
<DesignSystemBadge size="lg">Large</DesignSystemBadge>`}
          />
        </div>
      </Section>

      {/* Casos de Uso: Status */}
      <Section
        title="Exemplo: Indicadores de Status"
        description="Badges para representar estados e status."
      >
        <ExampleBlock>
          <div className="space-y-4">
            {/* Status de Pedido */}
            <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-[hsl(var(--text-emphasis))]">Pedido #12345</h4>
                <DesignSystemBadge variant="success" size="sm">Entregue</DesignSystemBadge>
              </div>
              <p className="text-sm text-[hsl(var(--text-label))]">Sistema Solar Residencial 5kWp</p>
            </div>

            <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-[hsl(var(--text-emphasis))]">Pedido #12344</h4>
                <DesignSystemBadge variant="info" size="sm">Em Trânsito</DesignSystemBadge>
              </div>
              <p className="text-sm text-[hsl(var(--text-label))]">Inversor Solar 10kW</p>
            </div>

            <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-[hsl(var(--text-emphasis))]">Pedido #12343</h4>
                <DesignSystemBadge variant="warning" size="sm">Processando</DesignSystemBadge>
              </div>
              <p className="text-sm text-[hsl(var(--text-label))]">Painel Fotovoltaico 550W (x12)</p>
            </div>

            <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-[hsl(var(--text-emphasis))]">Pedido #12342</h4>
                <DesignSystemBadge variant="error" size="sm">Cancelado</DesignSystemBadge>
              </div>
              <p className="text-sm text-[hsl(var(--text-label))]">Estrutura de Fixação</p>
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Casos de Uso: Categorias */}
      <Section
        title="Exemplo: Categorias e Tags"
        description="Badges para categorização e filtros."
      >
        <ExampleBlock>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Card de Produto */}
            <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-6">
              <div className="flex gap-2 mb-4">
                <DesignSystemBadge variant="accent" size="sm">Destaque</DesignSystemBadge>
                <DesignSystemBadge variant="success" size="sm">Em Estoque</DesignSystemBadge>
              </div>
              <h4 className="text-[hsl(var(--text-emphasis))] mb-2">Kit Solar Residencial</h4>
              <p className="text-sm text-[hsl(var(--text-label))]">
                Sistema completo com instalação incluída
              </p>
            </div>

            {/* Card de Artigo */}
            <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-6">
              <div className="flex gap-2 mb-4">
                <DesignSystemBadge variant="info" size="sm">Tutorial</DesignSystemBadge>
                <DesignSystemBadge variant="default" size="sm">5 min</DesignSystemBadge>
              </div>
              <h4 className="text-[hsl(var(--text-emphasis))] mb-2">Como calcular economia solar</h4>
              <p className="text-sm text-[hsl(var(--text-label))]">
                Aprenda a estimar sua economia mensal
              </p>
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Badges em Linha com Texto */}
      <Section
        title="Inline com Texto"
        description="Badges integrados ao fluxo de texto."
      >
        <ExampleBlock>
          <div className="space-y-4 max-w-2xl">
            <p className="text-[hsl(var(--text-emphasis))]">
              Este produto está <DesignSystemBadge variant="success" size="sm">Disponível</DesignSystemBadge> para
              entrega imediata em todo o Brasil.
            </p>

            <p className="text-[hsl(var(--text-emphasis))]">
              Aproveite a oferta <DesignSystemBadge variant="accent" size="sm">Limitada</DesignSystemBadge> de até
              30% de desconto em kits solares.
            </p>

            <p className="text-[hsl(var(--text-emphasis))]">
              Atenção: Este item requer <DesignSystemBadge variant="warning" size="sm">Instalação
              Profissional</DesignSystemBadge> para garantia.
            </p>
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<p>
  Este produto está <DesignSystemBadge variant="success" size="sm">
    Disponível
  </DesignSystemBadge> para entrega.
</p>`}
          />
        </div>
      </Section>

      {/* Tabelas com Badges */}
      <Section
        title="Exemplo: Tabela com Status"
        description="Badges em células de tabela para indicar status."
      >
        <ExampleBlock>
          <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] overflow-hidden">
            <table className="w-full">
              <thead className="bg-[hsl(var(--background-secondary))]">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-[hsl(var(--text-emphasis))]">Produto</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-[hsl(var(--text-emphasis))]">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-[hsl(var(--text-emphasis))]">Categoria</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-[hsl(var(--text-emphasis))]">Preço</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border-default))]">
                <tr>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-emphasis))]">Painel 550W</td>
                  <td className="px-6 py-4">
                    <DesignSystemBadge variant="success" size="sm">Em Estoque</DesignSystemBadge>
                  </td>
                  <td className="px-6 py-4">
                    <DesignSystemBadge variant="accent" size="sm">Destaque</DesignSystemBadge>
                  </td>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-emphasis))]">R$ 890</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-emphasis))]">Inversor 10kW</td>
                  <td className="px-6 py-4">
                    <DesignSystemBadge variant="warning" size="sm">Poucos</DesignSystemBadge>
                  </td>
                  <td className="px-6 py-4">
                    <DesignSystemBadge variant="default" size="sm">Padrão</DesignSystemBadge>
                  </td>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-emphasis))]">R$ 8.500</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-emphasis))]">Estrutura Solo</td>
                  <td className="px-6 py-4">
                    <DesignSystemBadge variant="error" size="sm">Esgotado</DesignSystemBadge>
                  </td>
                  <td className="px-6 py-4">
                    <DesignSystemBadge variant="default" size="sm">Acessório</DesignSystemBadge>
                  </td>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-emphasis))]">R$ 1.200</td>
                </tr>
              </tbody>
            </table>
          </div>
        </ExampleBlock>
      </Section>

      {/* Contadores */}
      <Section
        title="Badges como Contadores"
        description="Uso de badges para notificações e contagens."
      >
        <ExampleBlock>
          <div className="flex gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-[hsl(var(--text-emphasis))]">Notificações</span>
              <DesignSystemBadge variant="accent" size="sm">8</DesignSystemBadge>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[hsl(var(--text-emphasis))]">Mensagens</span>
              <DesignSystemBadge variant="info" size="sm">3</DesignSystemBadge>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[hsl(var(--text-emphasis))]">Alertas</span>
              <DesignSystemBadge variant="warning" size="sm">2</DesignSystemBadge>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[hsl(var(--text-emphasis))]">Erros</span>
              <DesignSystemBadge variant="error" size="sm">1</DesignSystemBadge>
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para uso do Badge QUARKS."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use cores semânticas corretamente</li>
              <li>• Mantenha labels curtos e claros (1-2 palavras)</li>
              <li>• Use variant="accent" para destaques QUARKS</li>
              <li>• Combine com ícones quando apropriado</li>
              <li>• Mantenha rounded-full consistente</li>
              <li>• Use size adequado ao contexto</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não use textos longos em badges</li>
              <li>• Não misture cores semânticas incorretamente</li>
              <li>• Não abuse de badges accent</li>
              <li>• Não altere o border-radius</li>
              <li>• Não use badges para ações clicáveis (use botão)</li>
              <li>• Não sobrecarregue a interface com muitos badges</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* API Props */}
      <Section
        title="API / Props"
        description="Propriedades disponíveis para o DesignSystemBadge."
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
                <td className="px-6 py-4"><code className="text-xs">variant</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">default</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  default | success | warning | error | info | accent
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
              <tr>
                <td className="px-6 py-4"><code className="text-xs">children</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">ReactNode</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Conteúdo do badge
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
    </DocumentationBlock>
  );
}
