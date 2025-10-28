import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock, VariantGrid, VariantItem } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemButton } from '../components/DesignSystemButton';
import { Download, Plus, Trash, Mail, ArrowRight, Loader2, Send, Heart, CheckCircle2, XCircle } from 'lucide-react';

export function ButtonPage() {
  return (
    <DocumentationBlock
      title="Botão"
      technicalName="Button"
      category="Components"
      description="Componente de botão do Design System QUARKS, inspirado no Orange DS e Banco Inter. Apresenta design arredondado (rounded-full), cor laranja var(--action-primary) como ação primária e múltiplas variantes."
    >
      {/* Anatomia */}
      <Section
        title="Anatomia"
        description="Estrutura e elementos que compõem o Button da QUARKS."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-8 shadow-sm">
          <div className="space-y-6">
            <div className="flex items-center justify-center">
              <div className="relative inline-flex">
                <DesignSystemButton size="lg" icon={<Plus className="w-5 h-5" />}>
                  Label do Botão
                </DesignSystemButton>
                <div className="absolute -top-8 left-0 text-xs text-[hsl(var(--text-muted))]">Ícone (opcional)</div>
                <div className="absolute -top-8 right-0 text-xs text-[hsl(var(--text-muted))]">Label</div>
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-[hsl(var(--text-muted))]">Container rounded-full</div>
              </div>
            </div>

            <div className="pt-8">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Border-radius:</strong> rounded-full (totalmente arredondado)</li>
                <li>• <strong>Cor primária:</strong> var(--action-primary) (laranja QUARKS)</li>
                <li>• <strong>Focus ring:</strong> ring-2 ring-[hsl(var(--action-primary))]</li>
                <li>• <strong>Shadow:</strong> Sutil no estado normal, elevada no hover</li>
                <li>• <strong>Transições:</strong> 200ms suaves em todos os estados</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Variantes */}
      <Section
        title="Variantes"
        description="Quatro variantes de estilo para diferentes níveis de ênfase."
      >
        <VariantGrid columns={4}>
          <VariantItem label="Primary" description="Ação principal laranja">
            <DesignSystemButton variant="primary">Primary</DesignSystemButton>
          </VariantItem>

          <VariantItem label="Secondary" description="Ação secundária neutra">
            <DesignSystemButton variant="secondary">Secondary</DesignSystemButton>
          </VariantItem>

          <VariantItem label="Outline" description="Borda laranja, fundo transparente">
            <DesignSystemButton variant="outline">Outline</DesignSystemButton>
          </VariantItem>

          <VariantItem label="Ghost" description="Estilo minimalista">
            <DesignSystemButton variant="ghost">Ghost</DesignSystemButton>
          </VariantItem>
        </VariantGrid>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { DesignSystemButton } from './components/DesignSystemButton';

<DesignSystemButton variant="primary">Primary</DesignSystemButton>
<DesignSystemButton variant="secondary">Secondary</DesignSystemButton>
<DesignSystemButton variant="outline">Outline</DesignSystemButton>
<DesignSystemButton variant="ghost">Ghost</DesignSystemButton>`}
          />
        </div>
      </Section>

      {/* Tamanhos */}
      <Section
        title="Tamanhos"
        description="Três tamanhos para diferentes contextos e hierarquias."
      >
        <VariantGrid columns={3}>
          <VariantItem label="Small" description="h-10 px-4 text-sm">
            <DesignSystemButton size="sm">Small</DesignSystemButton>
          </VariantItem>

          <VariantItem label="Medium" description="h-12 px-6 (padrão)">
            <DesignSystemButton size="md">Medium</DesignSystemButton>
          </VariantItem>

          <VariantItem label="Large" description="h-14 px-8 text-lg">
            <DesignSystemButton size="lg">Large</DesignSystemButton>
          </VariantItem>
        </VariantGrid>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemButton size="sm">Small</DesignSystemButton>
<DesignSystemButton size="md">Medium</DesignSystemButton>
<DesignSystemButton size="lg">Large</DesignSystemButton>`}
          />
        </div>
      </Section>

      {/* Com Ícones */}
      <Section
        title="Botões com Ícones"
        description="Adição de ícones à esquerda ou direita do label."
      >
        <ExampleBlock>
          <div className="flex flex-wrap gap-3">
            <DesignSystemButton icon={<Plus className="w-5 h-5" />}>
              Adicionar
            </DesignSystemButton>
            <DesignSystemButton variant="secondary" icon={<Download className="w-5 h-5" />}>
              Download
            </DesignSystemButton>
            <DesignSystemButton variant="outline" icon={<Mail className="w-5 h-5" />}>
              Enviar Email
            </DesignSystemButton>
            <DesignSystemButton 
              variant="primary" 
              icon={<ArrowRight className="w-5 h-5" />}
              iconPosition="right"
            >
              Continuar
            </DesignSystemButton>
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { Plus, Download, ArrowRight } from 'lucide-react';

// Ícone à esquerda (padrão)
<DesignSystemButton icon={<Plus className="w-5 h-5" />}>
  Adicionar
</DesignSystemButton>

// Ícone à direita
<DesignSystemButton 
  icon={<ArrowRight className="w-5 h-5" />}
  iconPosition="right"
>
  Continuar
</DesignSystemButton>`}
          />
        </div>
      </Section>

      {/* Estados */}
      <Section
        title="Estados"
        description="Estados visuais: normal, hover, active, disabled."
      >
        <div className="space-y-6">
          {/* Normal e Hover */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Normal, Hover e Active</h4>
            <ExampleBlock>
              <div className="flex gap-3 flex-wrap">
                <DesignSystemButton>Hover Me</DesignSystemButton>
                <DesignSystemButton variant="secondary">Hover Me</DesignSystemButton>
                <DesignSystemButton variant="outline">Hover Me</DesignSystemButton>
                <DesignSystemButton variant="ghost">Hover Me</DesignSystemButton>
              </div>
            </ExampleBlock>
            <p className="text-sm text-[hsl(var(--text-label))] mt-3">
              • <strong>Hover:</strong> Primary tem shadow-md, Outline inverte cores<br/>
              • <strong>Active:</strong> Cor mais escura (E66D00 para primary)
            </p>
          </div>

          {/* Disabled */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Disabled</h4>
            <ExampleBlock>
              <div className="flex gap-3 flex-wrap">
                <DesignSystemButton disabled>Disabled</DesignSystemButton>
                <DesignSystemButton variant="secondary" disabled>Disabled</DesignSystemButton>
                <DesignSystemButton variant="outline" disabled>Disabled</DesignSystemButton>
                <DesignSystemButton variant="ghost" disabled>Disabled</DesignSystemButton>
              </div>
            </ExampleBlock>
            <div className="mt-3">
              <CodeSnippet
                language="tsx"
                code={`<DesignSystemButton disabled>Disabled</DesignSystemButton>`}
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Full Width */}
      <Section
        title="Largura Completa"
        description="Botões que ocupam 100% da largura do container."
      >
        <ExampleBlock>
          <div className="w-full max-w-md space-y-3">
            <DesignSystemButton fullWidth>Botão Full Width</DesignSystemButton>
            <DesignSystemButton variant="outline" fullWidth>Botão Full Width</DesignSystemButton>
            <DesignSystemButton variant="secondary" fullWidth>Botão Full Width</DesignSystemButton>
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemButton fullWidth>
  Botão Full Width
</DesignSystemButton>`}
          />
        </div>
      </Section>

      {/* Exemplos de Uso */}
      <Section
        title="Exemplos de Uso"
        description="Composições comuns usando botões QUARKS."
      >
        <div className="space-y-6">
          {/* CTA Principal */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Call-to-Action Principal</h4>
            <ExampleBlock>
              <div className="bg-gradient-to-br from-[hsl(var(--action-primary))] to-[hsl(var(--quarks-orange-400))] rounded-md p-8 text-center text-[hsl(var(--text-on-primary))]">
                <h3 className="mb-2">Comece Agora Mesmo</h3>
                <p className="text-[hsl(var(--text-on-primary))] opacity-90 mb-6" style={{ fontSize: '14px' }}>
                  Junte-se a mais de 10.000 empresas que já economizam com energia solar
                </p>
                <DesignSystemButton 
                  variant="secondary" 
                  size="lg"
                  icon={<ArrowRight className="w-5 h-5" />}
                  iconPosition="right"
                >
                  Simular Economia
                </DesignSystemButton>
              </div>
            </ExampleBlock>
          </div>

          {/* Ações de Dialog */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Ações de Modal/Dialog</h4>
            <ExampleBlock>
              <div className="flex gap-3 justify-end">
                <DesignSystemButton variant="ghost">Cancelar</DesignSystemButton>
                <DesignSystemButton>Confirmar</DesignSystemButton>
              </div>
            </ExampleBlock>
          </div>

          {/* Barra de Ações */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Barra de Ações</h4>
            <ExampleBlock>
              <div className="flex gap-2">
                <DesignSystemButton variant="outline" size="sm" icon={<Plus className="w-4 h-4" />}>
                  Novo
                </DesignSystemButton>
                <DesignSystemButton variant="outline" size="sm" icon={<Download className="w-4 h-4" />}>
                  Exportar
                </DesignSystemButton>
                <DesignSystemButton variant="outline" size="sm" icon={<Trash className="w-4 h-4" />}>
                  Excluir
                </DesignSystemButton>
              </div>
            </ExampleBlock>
          </div>
        </div>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para uso do Button QUARKS."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use variant="primary" apenas 1x por seção</li>
              <li>• Use labels claros com verbos de ação</li>
              <li>• Combine ícones quando melhorar compreensão</li>
              <li>• Use size adequado ao contexto (lg para CTAs)</li>
              <li>• Mantenha consistência de rounded-full</li>
              <li>• Use disabled durante processamento</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não use múltiplos botões primary na mesma tela</li>
              <li>• Não use labels genéricos ("OK", "Clique")</li>
              <li>• Não misture estilos de border-radius</li>
              <li>• Não quebre texto em múltiplas linhas</li>
              <li>• Não use botões para navegação (use link)</li>
              <li>• Não altere a cor laranja var(--action-primary)</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* API Props */}
      <Section
        title="API / Props"
        description="Propriedades disponíveis para o DesignSystemButton."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md shadow-sm overflow-hidden">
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
                <td className="px-6 py-4"><code className="text-xs">primary</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  primary | secondary | outline | ghost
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
                <td className="px-6 py-4"><code className="text-xs">icon</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">ReactNode</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Ícone opcional (Lucide)
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">iconPosition</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">left</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  left | right
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">disabled</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">false</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Desabilita o botão
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">fullWidth</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">false</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Largura 100%
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">onClick</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">function</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Callback ao clicar
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
    </DocumentationBlock>
  );
}



