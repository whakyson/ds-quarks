import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { TokenDisplay } from '../shared/TokenDisplay';
import { CodeSnippet } from '../shared/CodeSnippet';
import { CheckCircle2, XCircle } from 'lucide-react';
import { spacingScale } from './data';

export function SpacingPage() {
  return (
    <DocumentationBlock
      title="Espaçamentos"
      technicalName="Spacing"
      category="Foundation"
      description="Sistema de espaçamento baseado em 8pt grid, garantindo consistência e ritmo visual em todo o Design System. Todos os valores são múltiplos de 4px (0.25rem)."
    >
      {/* 8pt Grid System */}
      <Section
        title="Sistema 8pt Grid"
        description="O 8pt grid é um sistema de espaçamento onde todos os valores são múltiplos de 8px, facilitando alinhamento consistente e escalabilidade."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-8 shadow-sm">
          <div className="space-y-6">
            <div>
              <h4 className="text-[hsl(var(--text-heading))] mb-2">Por que 8pt?</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Divisibilidade:</strong> 8 é divisível por 2 e 4, facilitando cálculos e subdivisões</li>
                <li>• <strong>Densidade de pixels:</strong> Funciona perfeitamente em displays 1x, 2x e 3x</li>
                <li>• <strong>Consistência:</strong> Cria ritmo visual previsível e harmonioso</li>
                <li>• <strong>Escalabilidade:</strong> Facilita responsividade e adaptação a diferentes telas</li>
              </ul>
            </div>

            <div className="grid grid-cols-8 gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <div
                  key={num}
                  className="bg-[hsl(var(--action-primary))] aspect-square rounded-md flex items-center justify-center text-[hsl(var(--text-on-primary))] text-xs font-medium"
                >
                  {num}
                </div>
              ))}
            </div>
            <p className="text-xs text-[hsl(var(--text-muted))] text-center">
              Grid base de 8 unidades
            </p>
          </div>
        </div>
      </Section>

      {/* Escala Visual */}
      <Section
        title="Escala Visual"
        description="Visualização de todos os tokens de espaçamento disponíveis, do menor (4px) ao maior (256px)."
      >
        <div className="space-y-4">
          {spacingScale.map((item) => (
            <div
              key={item.token}
              className="bg-[hsl(var(--background-secondary))] rounded-md p-4 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-48">
                  <div className="text-sm font-medium text-[hsl(var(--text-emphasis))]">
                    {item.token.replace('--space-', 'Space ')}
                  </div>
                  <div className="text-xs text-[hsl(var(--text-muted))] font-mono mt-0.5">
                    {item.px} / {item.rem}
                  </div>
                </div>
                <div className="flex-1">
                  <div
                    className="bg-[hsl(var(--action-primary))] h-8 rounded-md transition-all"
                    style={{ width: `var(${item.token})` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Tokens */}
      <Section
        title="Tokens de Espaçamento"
        description="Tokens CSS para uso em padding, margin, gap e outras propriedades de espaçamento."
      >
        <div className="grid md:grid-cols-2 gap-4">
          {spacingScale.map((item) => (
            <TokenDisplay
              key={item.token}
              cssVar={item.token}
              label={item.description}
              value={item.rem}
              hsl={item.px}
              preview={
                <div
                  className="bg-[hsl(var(--action-primary))] rounded"
                  style={{
                    width: `var(${item.token})`,
                    height: `var(${item.token})`,
                    minWidth: '8px',
                    minHeight: '8px',
                  }}
                />
              }
            />
          ))}
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="css"
            code={`/* Spacing Tokens - 8pt Grid */
--space-0: 0;
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px - Base */
--space-3: 0.75rem;  /* 12px */
--space-4: 1rem;     /* 16px */
--space-6: 1.5rem;   /* 24px */
--space-8: 2rem;     /* 32px */
--space-12: 3rem;    /* 48px */
--space-16: 4rem;    /* 64px */`}
          />
        </div>
      </Section>

      {/* Exemplos de Uso */}
      <Section
        title="Exemplos de Aplicação"
        description="Demonstrações práticas de como aplicar o sistema de espaçamento em componentes."
      >
        <div className="space-y-6">
          {/* Card com espaçamentos */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Card com Padding</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <div className="bg-[hsl(var(--background-secondary))] rounded-md shadow-sm overflow-hidden">
                  <div style={{ padding: 'var(--space-6)' }}>
                    <h3 className="text-[hsl(var(--text-emphasis))]">Título do Card</h3>
                    <p className="text-sm text-[hsl(var(--text-label))]" style={{ marginTop: 'var(--space-2)' }}>
                      Este card usa space-6 (24px) para padding externo e space-2 (8px) para margem entre elementos.
                    </p>
                    <div style={{ marginTop: 'var(--space-4)' }}>
                      <button className="px-4 py-2 bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] rounded-md text-sm">
                        Ação
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </ExampleBlock>
            <div className="mt-3">
              <CodeSnippet
                language="tsx"
                code={`<div style={{ padding: 'var(--space-6)' }}>
  <h3>Título</h3>
  <p style={{ marginTop: 'var(--space-2)' }}>Texto</p>
  <div style={{ marginTop: 'var(--space-4)' }}>
    <button>Ação</button>
  </div>
</div>`}
              />
            </div>
          </div>

          {/* Stack vertical */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Stack Vertical (Gap)</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <div className="flex flex-col" style={{ gap: 'var(--space-4)' }}>
                  <div className="bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] p-4 rounded-md">Item 1</div>
                  <div className="bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] p-4 rounded-md">Item 2</div>
                  <div className="bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] p-4 rounded-md">Item 3</div>
                </div>
              </div>
            </ExampleBlock>
            <div className="mt-3">
              <CodeSnippet
                language="tsx"
                code={`<div className="flex flex-col" style={{ gap: 'var(--space-4)' }}>
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>`}
              />
            </div>
          </div>

          {/* Grid */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Grid Layout</h4>
            <ExampleBlock>
              <div className="w-full">
                <div className="grid grid-cols-3" style={{ gap: 'var(--space-6)' }}>
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <div
                      key={num}
                      className="bg-[hsl(var(--background-secondary))] aspect-square rounded-md flex items-center justify-center text-[hsl(var(--text-emphasis))] shadow-sm"
                    >
                      {num}
                    </div>
                  ))}
                </div>
              </div>
            </ExampleBlock>
            <div className="mt-3">
              <CodeSnippet
                language="tsx"
                code={`<div className="grid grid-cols-3" style={{ gap: 'var(--space-6)' }}>
  {items.map(item => <div>{item}</div>)}
</div>`}
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Casos de Uso Comuns */}
      <Section
        title="Casos de Uso Comuns"
        description="Guia rápido de qual espaçamento usar em diferentes situações."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Micro Espaçamentos</h4>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li><code className="text-xs bg-[hsl(var(--background-primary))] px-2 py-1 rounded">space-1 (4px)</code> - Gap entre ícone e texto</li>
              <li><code className="text-xs bg-[hsl(var(--background-primary))] px-2 py-1 rounded">space-2 (8px)</code> - Espaço entre labels e inputs</li>
              <li><code className="text-xs bg-[hsl(var(--background-primary))] px-2 py-1 rounded">space-3 (12px)</code> - Padding interno de badges</li>
              <li><code className="text-xs bg-[hsl(var(--background-primary))] px-2 py-1 rounded">space-4 (16px)</code> - Padding de botões</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Componentes</h4>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li><code className="text-xs bg-[hsl(var(--background-primary))] px-2 py-1 rounded">space-4 (16px)</code> - Padding interno de cards pequenos</li>
              <li><code className="text-xs bg-[hsl(var(--background-primary))] px-2 py-1 rounded">space-6 (24px)</code> - Padding padrão de cards</li>
              <li><code className="text-xs bg-[hsl(var(--background-primary))] px-2 py-1 rounded">space-8 (32px)</code> - Padding de modais e dialogs</li>
              <li><code className="text-xs bg-[hsl(var(--background-primary))] px-2 py-1 rounded">space-12 (48px)</code> - Espaço entre seções relacionadas</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Layout</h4>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li><code className="text-xs bg-[hsl(var(--background-primary))] px-2 py-1 rounded">space-12 (48px)</code> - Margin entre blocos de conteúdo</li>
              <li><code className="text-xs bg-[hsl(var(--background-primary))] px-2 py-1 rounded">space-16 (64px)</code> - Padding de containers</li>
              <li><code className="text-xs bg-[hsl(var(--background-primary))] px-2 py-1 rounded">space-20 (80px)</code> - Espaço entre seções principais</li>
              <li><code className="text-xs bg-[hsl(var(--background-primary))] px-2 py-1 rounded">space-24 (96px)</code> - Padding vertical de hero sections</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Páginas</h4>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li><code className="text-xs bg-[hsl(var(--background-primary))] px-2 py-1 rounded">space-32 (128px)</code> - Espaço entre módulos de página</li>
              <li><code className="text-xs bg-[hsl(var(--background-primary))] px-2 py-1 rounded">space-40 (160px)</code> - Top padding de landing pages</li>
              <li><code className="text-xs bg-[hsl(var(--background-primary))] px-2 py-1 rounded">space-48 (192px)</code> - Hero sections grandes</li>
              <li><code className="text-xs bg-[hsl(var(--background-primary))] px-2 py-1 rounded">space-64 (256px)</code> - Espaçamentos dramáticos</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para aplicação do sistema de espaçamento."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use apenas valores da escala de espaçamento</li>
              <li>• Mantenha consistência em elementos similares</li>
              <li>• Use espaços maiores para separar seções</li>
              <li>• Aplique gaps em flex e grid ao invés de margins</li>
              <li>• Documente qual espaço usar em cada contexto</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não use valores arbitrários (15px, 22px, etc)</li>
              <li>• Não misture diferentes sistemas de espaçamento</li>
              <li>• Não use espaços muito pequenos entre seções</li>
              <li>• Não ignore o grid em layouts complexos</li>
              <li>• Não use padding quando margin seria mais apropriado</li>
            </ul>
          </div>
        </div>
      </Section>
    </DocumentationBlock>
  );
}

