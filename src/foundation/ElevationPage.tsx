import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock, VariantGrid, VariantItem } from '../shared/ExampleBlock';
import { TokenDisplay } from '../shared/TokenDisplay';
import { CodeSnippet } from '../shared/CodeSnippet';
import { CheckCircle2, XCircle } from 'lucide-react';

export function ElevationPage() {
  const elevationLevels = [
    { token: '--shadow-none', name: 'None', value: '0 0 0 0 rgba(0,0,0,0)', description: 'Sem elevação', use: 'Elementos planos' },
    { token: '--shadow-xs', name: 'XS', value: '0 1px 2px 0 rgba(0, 0, 0, 0.03)', description: 'Elevação mínima', use: 'Divisores sutis' },
    { token: '--shadow-sm', name: 'SM', value: '0 1px 3px 0 rgba(0, 0, 0, 0.04)', description: 'Elevação pequena', use: 'Cards padrão' },
    { token: '--shadow-md', name: 'MD', value: '0 2px 8px 0 rgba(0, 0, 0, 0.05)', description: 'Elevação média', use: 'Elementos interativos' },
    { token: '--shadow-lg', name: 'LG', value: '0 4px 12px 0 rgba(0, 0, 0, 0.08)', description: 'Elevação grande', use: 'Dropdowns, popovers' },
    { token: '--shadow-xl', name: 'XL', value: '0 8px 24px 0 rgba(0, 0, 0, 0.12)', description: 'Elevação muito grande', use: 'Modais, sidebars' },
    { token: '--shadow-2xl', name: '2XL', value: '0 16px 48px 0 rgba(0, 0, 0, 0.16)', description: 'Elevação máxima', use: 'Elementos flutuantes' },
  ];

  return (
    <DocumentationBlock
      title="Elevação e Sombras"
      technicalName="Elevation & Shadows"
      category="Foundation"
      description="Sistema de elevação baseado em Material 3, usando sombras sutis para criar hierarquia e profundidade visual. Sombras são aplicadas de forma progressiva para indicar importância e estado."
    >
      {/* Conceito de Elevação */}
      <Section
        title="Conceito de Elevação"
        description="A elevação cria hierarquia visual através de sombras, indicando a posição de elementos no eixo Z."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-8 shadow-sm">
          <div className="space-y-6">
            <div>
              <h4 className="text-[hsl(var(--text-emphasis))] mb-2">Princípios Material 3</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Sutil:</strong> Sombras são discretas e naturais, evitando efeitos exagerados</li>
                <li>• <strong>Consistente:</strong> Cada nível tem propósito específico no design system</li>
                <li>• <strong>Progressiva:</strong> Aumenta gradualmente conforme importância do elemento</li>
                <li>• <strong>Funcional:</strong> Indica interatividade e estado (hover, focus, active)</li>
              </ul>
            </div>

            <div className="grid grid-cols-5 gap-4 pt-4">
              {[0, 1, 2, 3, 4].map((level) => (
                <div key={level} className="text-center space-y-2">
                  <div
                    className="bg-white aspect-square rounded-md flex items-center justify-center text-[hsl(var(--text-emphasis))] font-medium"
                    style={{
                      boxShadow: level === 0 ? 'none' : 
                                 level === 1 ? 'var(--shadow-xs)' :
                                 level === 2 ? 'var(--shadow-sm)' :
                                 level === 3 ? 'var(--shadow-md)' :
                                 'var(--shadow-lg)'
                    }}
                  >
                    {level}
                  </div>
                  <div className="text-xs text-[hsl(var(--text-muted))]">
                    Nível {level}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Níveis de Elevação */}
      <Section
        title="Níveis de Elevação"
        description="Sete níveis de sombra, do none até 2xl, para cobrir todos os casos de uso do Design System."
      >
        <div className="space-y-6">
          {elevationLevels.map((level) => (
            <div key={level.token} className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Info */}
                <div className="space-y-3">
                  <div>
                    <div className="text-lg font-medium text-[hsl(var(--text-emphasis))]">
                      Shadow {level.name}
                    </div>
                    <div className="text-sm text-[hsl(var(--text-label))] mt-1">
                      {level.description}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-xs text-[hsl(var(--text-muted))] mb-1">Token CSS</div>
                    <code className="text-xs font-mono bg-[hsl(var(--background-primary))] px-3 py-2 rounded-md block">
                      var({level.token})
                    </code>
                  </div>

                  <div>
                    <div className="text-xs text-[hsl(var(--text-muted))] mb-1">Valor</div>
                    <code className="text-xs font-mono bg-[hsl(var(--background-primary))] px-3 py-2 rounded-md block text-[hsl(var(--text-label))]">
                      {level.value}
                    </code>
                  </div>

                  <div>
                    <div className="text-xs text-[hsl(var(--text-muted))] mb-1">Uso Recomendado</div>
                    <div className="text-sm text-[hsl(var(--text-label))]">
                      {level.use}
                    </div>
                  </div>
                </div>

                {/* Preview */}
                <div className="flex items-center justify-center p-8 bg-[hsl(var(--background-primary))] rounded-md">
                  <div
                    className="w-32 h-32 bg-white rounded-md flex items-center justify-center text-[hsl(var(--text-emphasis))] font-medium"
                    style={{ boxShadow: `var(${level.token})` }}
                  >
                    {level.name}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Tokens */}
      <Section
        title="Tokens de Elevação"
        description="Variáveis CSS para aplicação de sombras em seus componentes."
      >
        <div className="grid md:grid-cols-2 gap-4">
          {elevationLevels.map((level) => (
            <TokenDisplay
              key={level.token}
              cssVar={level.token}
              label={`Shadow ${level.name}`}
              description={level.description}
              preview={
                <div
                  className="w-12 h-12 bg-white rounded-md"
                  style={{ boxShadow: `var(${level.token})` }}
                />
              }
            />
          ))}
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="css"
            code={`/* Elevation Tokens - Material 3 Style */
--shadow-none: 0 0 0 0 rgba(0,0,0,0);
--shadow-xs: 0 1px 2px 0 rgba(0, 0, 0, 0.03);
--shadow-sm: 0 1px 3px 0 rgba(0, 0, 0, 0.04);
--shadow-md: 0 2px 8px 0 rgba(0, 0, 0, 0.05);
--shadow-lg: 0 4px 12px 0 rgba(0, 0, 0, 0.08);
--shadow-xl: 0 8px 24px 0 rgba(0, 0, 0, 0.12);
--shadow-2xl: 0 16px 48px 0 rgba(0, 0, 0, 0.16);`}
          />
        </div>
      </Section>

      {/* Estados Interativos */}
      <Section
        title="Estados Interativos"
        description="Aplicação de elevação para indicar diferentes estados de componentes interativos."
      >
        <VariantGrid columns={3}>
          <VariantItem label="Default" description="Estado padrão">
            <button
              className="px-6 py-3 bg-white rounded-md text-[hsl(var(--text-emphasis))] font-medium transition-shadow"
              style={{ boxShadow: 'var(--shadow-sm)' }}
            >
              Botão
            </button>
          </VariantItem>

          <VariantItem label="Hover" description="Ao passar o mouse">
            <button
              className="px-6 py-3 bg-white rounded-md text-[hsl(var(--text-emphasis))] font-medium"
              style={{ boxShadow: 'var(--shadow-md)' }}
            >
              Botão
            </button>
          </VariantItem>

          <VariantItem label="Active/Focus" description="Ao clicar ou focar">
            <button
              className="px-6 py-3 bg-white rounded-md text-[hsl(var(--text-emphasis))] font-medium"
              style={{ boxShadow: 'var(--shadow-lg)' }}
            >
              Botão
            </button>
          </VariantItem>
        </VariantGrid>

        <div className="mt-6">
          <CodeSnippet
            language="css"
            code={`.button {
  box-shadow: var(--shadow-sm);
  transition: box-shadow 200ms ease;
}

.button:hover {
  box-shadow: var(--shadow-md);
}

.button:active,
.button:focus {
  box-shadow: var(--shadow-lg);
}`}
          />
        </div>
      </Section>

      {/* Exemplos Práticos */}
      <Section
        title="Exemplos Práticos"
        description="Demonstrações de aplicação de elevação em componentes comuns."
      >
        <div className="space-y-8">
          {/* Cards */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Cards</h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-md p-6 shadow-sm">
                <div className="text-sm font-medium text-[hsl(var(--text-emphasis))]">Shadow SM</div>
                <p className="text-xs text-[hsl(var(--text-label))] mt-2">
                  Card padrão com elevação sutil
                </p>
              </div>
              <div className="bg-white rounded-md p-6 shadow-md">
                <div className="text-sm font-medium text-[hsl(var(--text-emphasis))]">Shadow MD</div>
                <p className="text-xs text-[hsl(var(--text-label))] mt-2">
                  Card com destaque médio
                </p>
              </div>
              <div className="bg-white rounded-md p-6 shadow-lg">
                <div className="text-sm font-medium text-[hsl(var(--text-emphasis))]">Shadow LG</div>
                <p className="text-xs text-[hsl(var(--text-label))] mt-2">
                  Card com forte destaque
                </p>
              </div>
            </div>
          </div>

          {/* Botões */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Botões com Elevação</h4>
            <ExampleBlock>
              <div className="flex gap-4 flex-wrap">
                <button className="px-6 py-3 bg-white rounded-md text-[hsl(var(--text-emphasis))] font-medium shadow-sm hover:shadow-md transition-shadow">
                  Botão Padrão
                </button>
                <button className="px-6 py-3 bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] rounded-md font-medium shadow-md hover:shadow-lg transition-shadow">
                  Botão Primário
                </button>
                <button className="px-6 py-3 bg-white rounded-md text-[hsl(var(--text-emphasis))] font-medium shadow-lg hover:shadow-xl transition-shadow">
                  Botão Destaque
                </button>
              </div>
            </ExampleBlock>
          </div>

          {/* Dropdown */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Dropdown Menu</h4>
            <ExampleBlock>
              <div className="inline-block">
                <div className="bg-white rounded-md shadow-lg p-2 min-w-[200px]">
                  <div className="px-3 py-2 text-sm text-[hsl(var(--text-emphasis))] hover:bg-[hsl(var(--background-secondary))] rounded-md cursor-pointer">
                    Item 1
                  </div>
                  <div className="px-3 py-2 text-sm text-[hsl(var(--text-emphasis))] hover:bg-[hsl(var(--background-secondary))] rounded-md cursor-pointer">
                    Item 2
                  </div>
                  <div className="px-3 py-2 text-sm text-[hsl(var(--text-emphasis))] hover:bg-[hsl(var(--background-secondary))] rounded-md cursor-pointer">
                    Item 3
                  </div>
                </div>
              </div>
            </ExampleBlock>
            <div className="mt-3">
              <CodeSnippet
                language="tsx"
                code={`<div className="bg-white rounded-md shadow-lg p-2">
  <div className="px-3 py-2 hover:bg-secondary rounded-md">
    Item 1
  </div>
</div>`}
              />
            </div>
          </div>

          {/* Modal */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Modal / Dialog</h4>
            <ExampleBlock dark>
              <div className="bg-white rounded-md shadow-2xl p-8 max-w-md">
                <h3 className="text-[hsl(var(--text-emphasis))] mb-2">Título do Modal</h3>
                <p className="text-sm text-[hsl(var(--text-label))] mb-6">
                  Este modal usa shadow-2xl para criar máxima separação do fundo.
                </p>
                <div className="flex gap-3">
                  <button className="px-4 py-2 bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] rounded-md text-sm">
                    Confirmar
                  </button>
                  <button className="px-4 py-2 bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-emphasis))] rounded-md text-sm">
                    Cancelar
                  </button>
                </div>
              </div>
            </ExampleBlock>
          </div>
        </div>
      </Section>

      {/* Focus Ring */}
      <Section
        title="Focus Ring"
        description="Sombra especial para indicar foco em elementos interativos, importante para acessibilidade."
      >
        <ExampleBlock>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Campo com focus ring"
              className="px-4 py-3 rounded-md border border-[hsl(var(--border-default))] outline-none focus:shadow-[0_0_0_3px_hsl(var(--action-primary)/0.3)] transition-shadow"
            />
            <button className="px-6 py-3 bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] rounded-md font-medium outline-none focus:shadow-[0_0_0_3px_hsl(var(--action-primary)/0.3)] transition-shadow">
              Botão com Focus Ring
            </button>
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="css"
            code={`/* Focus Ring Token */
--shadow-focus: 0 0 0 3px hsl(var(--focus-ring) / 0.3);

/* Aplicação */
.button:focus-visible {
  outline: none;
  box-shadow: var(--shadow-focus);
}`}
          />
        </div>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para aplicação de elevação e sombras."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use sombras para indicar interatividade</li>
              <li>• Aumente elevação em estados hover/focus</li>
              <li>• Seja consistente na aplicação por tipo de componente</li>
              <li>• Use transition para mudanças suaves de sombra</li>
              <li>• Combine com border-radius adequado</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não use sombras muito escuras ou pesadas</li>
              <li>• Não abuse de múltiplos níveis na mesma tela</li>
              <li>• Não use elevação sem propósito funcional</li>
              <li>• Não ignore o focus ring em elementos interativos</li>
              <li>• Não misture estilos de sombra diferentes</li>
            </ul>
          </div>
        </div>
      </Section>
    </DocumentationBlock>
  );
}

