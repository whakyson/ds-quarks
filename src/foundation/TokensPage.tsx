import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { Info, Palette, Type, Maximize2, Box, Layers, Zap, ArrowRight, BookOpen } from 'lucide-react';
import {
  colorGroups,
  spacingScale,
  textColorGroups,
  displayStyles,
  headingStyles,
  bodyStyles,
  labelStyles,
  captionStyles,
} from './data';

export function TokensPage() {
  const colorTokenCount = colorGroups.reduce(
    (accumulator, group) => accumulator + group.swatches.length,
    0,
  );

  const typographyTokenCount =
    textColorGroups.reduce((accumulator, group) => accumulator + group.tokens.length, 0) +
    displayStyles.length +
    headingStyles.length +
    bodyStyles.length +
    labelStyles.length +
    captionStyles.length;

  const spacingTokenCount = spacingScale.length;

  // Foundation Category Cards
  const foundationCards = [
    {
      icon: <Palette className="w-6 h-6" />,
      title: 'Cores',
      subtitle: 'Color System',
      description: 'Paleta Orange, Neutral, Error + tokens semânticos de background, border e action.',
      count: `${colorTokenCount} tokens`,
      link: 'colors',
    },
    {
      icon: <Type className="w-6 h-6" />,
      title: 'Tipografia',
      subtitle: 'Typography',
      description: 'Família de fontes, hierarquia de cores de texto e estilos de texto completos.',
      count: `${typographyTokenCount} tokens`,
      link: 'typography',
    },
    {
      icon: <Maximize2 className="w-6 h-6" />,
      title: 'Espaçamentos',
      subtitle: 'Spacing',
      description: 'Sistema 8pt grid com tokens de 4px a 256px para margens e paddings.',
      count: `${spacingTokenCount} tokens`,
      link: 'spacing',
    },
    {
      icon: <Box className="w-6 h-6" />,
      title: 'Arredondamentos',
      subtitle: 'Border Radius',
      description: 'Padrão de 4px absoluto + tokens adicionais para casos específicos.',
      count: '8 tokens',
      link: 'radius',
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: 'Elevação',
      subtitle: 'Shadows',
      description: 'Sistema de sombras em 5 níveis para criar hierarquia visual.',
      count: '5 níveis',
      link: 'elevation',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Ícones',
      subtitle: 'Icons',
      description: 'Biblioteca Lucide React, tamanhos padrão e diretrizes de uso.',
      count: '1000+ ícones',
      link: 'icons',
    },
  ];

  return (
    <DocumentationBlock
      title="Design Tokens"
      category="Foundation"
      description="Introdução ao sistema de tokens de design do Engenharia Humana. Valores centralizados que garantem consistência em todo o Design System."
    >
      {/* O QUE SÃO TOKENS */}
      <Section
        title="O que são Design Tokens?"
        description="Valores de design centralizados armazenados como variáveis CSS que servem como fonte única de verdade."
      >
        <div className="rounded-md bg-[hsl(var(--background-secondary))] p-8 shadow-sm border border-[hsl(var(--border-default))]">
          <div className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 rounded-md bg-[hsl(var(--action-primary))] flex items-center justify-center">
                <Info className="w-8 h-8 text-[hsl(var(--text-on-primary))]" />
              </div>
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <h4 className="text-[hsl(var(--text-heading))] mb-2">
                  Valores de Design como Código
                </h4>
                <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed">
                  Design tokens são pares nome-valor que armazenam decisões de design visual 
                  (cores, espaçamentos, tipografia, etc.) em um formato reutilizável. 
                  Em vez de usar valores fixos como <code className="px-1 py-0.5 bg-[hsl(var(--background-tertiary))] rounded text-xs">var(--action-primary)</code>, 
                  usamos tokens semânticos como <code className="px-1 py-0.5 bg-[hsl(var(--background-tertiary))] rounded text-xs">var(--action-primary)</code>.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-[hsl(var(--background-primary))] rounded-md p-4 border border-[hsl(var(--border-default))]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[hsl(var(--text-error))]">✗</span>
                    <span className="text-sm font-medium text-[hsl(var(--text-heading))]">Sem Tokens</span>
                  </div>
                  <code className="text-xs text-[hsl(var(--text-label))] block">
                    background: var(--action-primary);
                  </code>
                </div>

                <div className="bg-[hsl(var(--background-primary))] rounded-md p-4 border-2 border-[hsl(var(--action-primary))]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[hsl(var(--quarks-orange-600))]">✓</span>
                    <span className="text-sm font-medium text-[hsl(var(--text-heading))]">Com Tokens</span>
                  </div>
                  <code className="text-xs text-[hsl(var(--action-primary))] block">
                    background: hsl(var(--action-primary));
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* POR QUE USAR TOKENS */}
      <Section
        title="Por que usar Design Tokens?"
        description="Benefícios de centralizar decisões de design em variáveis reutilizáveis."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm border border-[hsl(var(--border-default))]">
            <div className="w-10 h-10 rounded-md bg-[hsl(var(--action-primary)/0.1)] flex items-center justify-center mb-4">
              <Palette className="w-5 h-5 text-[hsl(var(--action-primary))]" />
            </div>
            <h4 className="text-[hsl(var(--text-heading))] mb-2">Consistência Visual</h4>
            <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed">
              Todos os componentes compartilham os mesmos valores, garantindo uma experiência 
              unificada em toda a aplicação. Mudar um token atualiza todos os usos automaticamente.
            </p>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm border border-[hsl(var(--border-default))]">
            <div className="w-10 h-10 rounded-md bg-[hsl(var(--action-primary)/0.1)] flex items-center justify-center mb-4">
              <Zap className="w-5 h-5 text-[hsl(var(--action-primary))]" />
            </div>
            <h4 className="text-[hsl(var(--text-heading))] mb-2">Manutenção Fácil</h4>
            <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed">
              Altere uma cor, espaçamento ou sombra em um único lugar e veja a mudança 
              refletida em todos os componentes que usam aquele token.
            </p>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm border border-[hsl(var(--border-default))]">
            <div className="w-10 h-10 rounded-md bg-[hsl(var(--action-primary)/0.1)] flex items-center justify-center mb-4">
              <Layers className="w-5 h-5 text-[hsl(var(--action-primary))]" />
            </div>
            <h4 className="text-[hsl(var(--text-heading))] mb-2">Suporte a Temas</h4>
            <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed">
              Tokens semânticos facilitam a implementação de modo escuro, temas personalizados 
              e variações de marca sem reescrever código.
            </p>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm border border-[hsl(var(--border-default))]">
            <div className="w-10 h-10 rounded-md bg-[hsl(var(--action-primary)/0.1)] flex items-center justify-center mb-4">
              <BookOpen className="w-5 h-5 text-[hsl(var(--action-primary))]" />
            </div>
            <h4 className="text-[hsl(var(--text-heading))] mb-2">Clareza Semântica</h4>
            <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed">
              Nomes descritivos como <code className="text-xs">--text-heading</code> são mais 
              claros do que valores arbitrários, melhorando a legibilidade do código.
            </p>
          </div>
        </div>
      </Section>

      {/* COMO USAR TOKENS */}
      <Section
        title="Como Usar Tokens"
        description="Sintaxe e exemplos práticos de uso dos tokens CSS."
      >
        <div className="space-y-6">
          {/* Exemplo CSS */}
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm border border-[hsl(var(--border-default))]">
            <h4 className="text-[hsl(var(--text-heading))] mb-3">Sintaxe CSS/Tailwind</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Use a função <code className="px-1 py-0.5 bg-[hsl(var(--background-tertiary))] rounded text-xs">var()</code> para 
              acessar o valor de um token CSS:
            </p>
            <CodeSnippet
              language="css"
              code={`/* CSS Puro */
.button-primary {
  background: hsl(var(--action-primary));
  color: hsl(var(--text-on-primary));
  border-radius: var(--radius-sm);
  padding: var(--space-3) var(--space-6);
}

/* Tailwind CSS */
<button className="bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] rounded-md px-6 py-3">
  Botão Primário
</button>`}
            />
          </div>

          {/* Nomenclatura */}
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm border border-[hsl(var(--border-default))]">
            <h4 className="text-[hsl(var(--text-heading))] mb-3">Convenção de Nomenclatura</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Todos os tokens seguem o padrão <code className="px-1 py-0.5 bg-[hsl(var(--background-tertiary))] rounded text-xs">--categoria-tipo-variação</code>:
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-[hsl(var(--background-primary))] rounded-md">
                <code className="text-sm text-[hsl(var(--action-primary))] font-mono flex-shrink-0">--quarks-orange-500</code>
                <span className="text-xs text-[hsl(var(--text-label))]">Token de paleta (marca + cor + nível)</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-[hsl(var(--background-primary))] rounded-md">
                <code className="text-sm text-[hsl(var(--action-primary))] font-mono flex-shrink-0">--action-primary</code>
                <span className="text-xs text-[hsl(var(--text-label))]">Token semântico (propósito)</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-[hsl(var(--background-primary))] rounded-md">
                <code className="text-sm text-[hsl(var(--action-primary))] font-mono flex-shrink-0">--text-heading</code>
                <span className="text-xs text-[hsl(var(--text-label))]">Token de texto (hierarquia)</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-[hsl(var(--background-primary))] rounded-md">
                <code className="text-sm text-[hsl(var(--action-primary))] font-mono flex-shrink-0">--space-4</code>
                <span className="text-xs text-[hsl(var(--text-label))]">Token de espaçamento (valor em escala)</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CATEGORIAS DE TOKENS */}
      <Section
        title="Categorias de Tokens"
        description="Explore a documentação completa de cada categoria de tokens do sistema."
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {foundationCards.map((card) => (
            <div
              key={card.link}
              className="group bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm border border-[hsl(var(--border-default))] hover:shadow-md hover:border-[hsl(var(--action-primary)/0.3)] transition-all cursor-pointer"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-md bg-[hsl(var(--action-primary)/0.1)] flex items-center justify-center flex-shrink-0 group-hover:bg-[hsl(var(--action-primary)/0.2)] transition-colors">
                  <div className="text-[hsl(var(--action-primary))]">
                    {card.icon}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[hsl(var(--text-heading))]">
                    {card.title}
                  </h4>
                  <code className="text-xs text-[hsl(var(--text-muted))]">
                    {card.subtitle}
                  </code>
                </div>
              </div>
              
              <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed mb-4">
                {card.description}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[hsl(var(--text-caption))] px-2 py-1 bg-[hsl(var(--background-tertiary))] rounded-md">
                  {card.count}
                </span>
                <div className="flex items-center gap-2 text-sm font-medium text-[hsl(var(--action-primary))] group-hover:gap-3 transition-all">
                  Ver tokens
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-[hsl(var(--quarks-orange-50))] border border-[hsl(var(--quarks-orange-200))] rounded-md p-6">
          <div className="flex gap-3">
            <Info className="w-5 h-5 text-[hsl(var(--action-primary))] flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-[hsl(var(--text-heading))] mb-2">Navegue pelas Categorias</h4>
              <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed">
                Cada categoria acima possui sua própria página de documentação com todos os tokens, 
                valores, exemplos visuais e diretrizes de uso. Clique em qualquer card ou use a 
                navegação lateral <strong>Foundation</strong> para explorar.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* ONDE FICAM OS TOKENS */}
      <Section
        title="Onde Estão Definidos?"
        description="Localização dos tokens no código do projeto."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm border border-[hsl(var(--border-default))]">
          <div className="flex gap-4 mb-4">
            <div className="w-10 h-10 rounded-md bg-[hsl(var(--action-primary))] flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-5 h-5 text-[hsl(var(--text-on-primary))]" />
            </div>
            <div>
              <h4 className="text-[hsl(var(--text-heading))] mb-1">Arquivo de Tokens</h4>
              <code className="text-sm text-[hsl(var(--text-label))] font-mono">
                /styles/globals.css
              </code>
            </div>
          </div>
          
          <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed mb-4">
            Todos os tokens do Design System são definidos como variáveis CSS no arquivo 
            <code className="px-1 py-0.5 bg-[hsl(var(--background-tertiary))] rounded text-xs mx-1">globals.css</code>. 
            Este é o arquivo fonte único de verdade para todas as decisões de design.
          </p>

          <CodeSnippet
            language="css"
            code={`:root {
  /* Orange Palette */
  --quarks-orange-500: 28 100% 50%;
  --action-primary: var(--quarks-orange-500);
  
  /* Text Colors */
  --text-heading: 222 8.3% 18.2%;
  --text-body: 218 11% 30%;
  --text-label: 217 7% 45%;
  
  /* Spacing */
  --space-4: 1rem; /* 16px */
  --space-6: 1.5rem; /* 24px */
  
  /* Border Radius */
  --radius-sm: 0.25rem; /* 4px - PADRÃO */
}`}
          />
        </div>
      </Section>
    </DocumentationBlock>
  );
}

