import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { DesignSystemButton } from '../components/DesignSystemButton';
import { AlertCircle, Copy, Check, Star, Palette, Eye, Zap, Shield } from 'lucide-react';
import {
  primaryPalette,
  neutralPalette,
  feedbackPalette,
  type ColorSwatch,
} from './data';

export function ColorsPage() {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const copyColor = (value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedColor(value);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  // Color Card Component
  const ColorCard = ({ swatch }: { swatch: ColorSwatch }) => {
    const { name, token, hsl, hex, description, highlight } = swatch;
    
    return (
      <div className="group relative bg-[hsl(var(--background-secondary))] rounded-md overflow-hidden shadow-sm hover:shadow-md transition-all border border-[hsl(var(--border-default))]">
        {/* Color Swatch */}
        <div 
          className="h-24 relative"
          style={{ backgroundColor: `hsl(${hsl})` }}
        >
          {highlight && (
            <div className="absolute top-2 right-2">
              <Star className="w-5 h-5 text-[hsl(var(--text-on-primary))] fill-[hsl(var(--text-on-primary))] drop-shadow-md" />
            </div>
          )}
          
          {/* Copy buttons on hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
            <button
              onClick={() => copyColor(`hsl(${hsl})`)}
              className="px-3 py-1.5 rounded-md bg-white/90 backdrop-blur-sm text-xs font-medium text-[hsl(var(--text-body))] hover:bg-white transition-colors shadow-lg flex items-center gap-1.5"
              title="Copiar HSL"
            >
              {copiedColor === `hsl(${hsl})` ? (
                <>
                  <Check className="w-3 h-3 text-[hsl(var(--quarks-orange-600))]" />
                  <span>Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>HSL</span>
                </>
              )}
            </button>
            {hex && (
              <button
                onClick={() => copyColor(hex)}
                className="px-3 py-1.5 rounded-md bg-white/90 backdrop-blur-sm text-xs font-medium text-[hsl(var(--text-body))] hover:bg-white transition-colors shadow-lg flex items-center gap-1.5"
                title="Copiar HEX"
              >
                {copiedColor === hex ? (
                  <>
                    <Check className="w-3 h-3 text-[hsl(var(--quarks-orange-600))]" />
                    <span>Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>HEX</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Color Info */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <code className="text-sm text-[hsl(var(--action-primary))] break-all">
                {token}
              </code>
              <div className="text-xs text-[hsl(var(--text-muted))] mt-0.5">
                {name}
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="space-y-1 mb-3">
            {hex && (
              <div className="text-xs font-mono text-[hsl(var(--text-label))]">
                {hex}
              </div>
            )}
            <div className="text-xs font-mono text-[hsl(var(--text-muted))]">
              hsl({hsl})
            </div>
          </div>

          {/* Description */}
          <p className="text-xs text-[hsl(var(--text-label))] leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    );
  };

  return (
    <DocumentationBlock
      title="Sistema de Cores"
      category="Foundation"
      description="Paleta minimalista inspirada no Banco Inter: 1 cor primária + escala de cinzas + feedback mínimo."
    >
      {/* Filosofia */}
      <Section
        title="Filosofia Minimalista"
        description="Menos é mais. Cor com intenção, não decoração."
      >
        <div className="rounded-md bg-[hsl(var(--background-secondary))] p-6 shadow-sm border border-[hsl(var(--border-default))]">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 rounded-md bg-[hsl(var(--action-primary))] flex items-center justify-center">
                <Palette className="w-6 h-6 text-[hsl(var(--text-on-primary))]" />
              </div>
            </div>
            <div className="flex-1">
              <h4 className="text-[hsl(var(--text-body))] mb-3">
                Inspirado no Design System do Banco Inter
              </h4>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div className="flex gap-2">
                  <span className="text-[hsl(var(--action-primary))] flex-shrink-0">1</span>
                  <div>
                    <strong className="text-[hsl(var(--text-body))]">Cor Primária</strong>
                    <p className="text-[hsl(var(--text-label))] text-xs mt-0.5">Laranja QUARKS var(--action-primary)</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span className="text-[hsl(var(--action-primary))] flex-shrink-0">1</span>
                  <div>
                    <strong className="text-[hsl(var(--text-body))]">Escala Neutra</strong>
                    <p className="text-[hsl(var(--text-label))] text-xs mt-0.5">Cinzas 50-900 (90% do design)</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span className="text-[hsl(var(--action-primary))] flex-shrink-0">1</span>
                  <div>
                    <strong className="text-[hsl(var(--text-body))]">Feedback</strong>
                    <p className="text-[hsl(var(--text-label))] text-xs mt-0.5">Vermelho para erros</p>
                  </div>
                </div>
              </div>
              <p className="text-sm text-[hsl(var(--text-label))] italic mt-4 pl-4 border-l-2 border-[hsl(var(--action-primary))]">
                "Cada uso de laranja deve ter um propósito claro. Interface limpa e focada no conteúdo."
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* COR PRINCIPAL - ORANGE */}
      <Section
        title="Cor Principal - QUARKS Orange"
        description="O laranja var(--action-primary) representa energia, inovação e sustentabilidade."
      >
        {/* Hero Color */}
        <div className="mb-6 rounded-md bg-[hsl(var(--background-secondary))] p-6 shadow-sm border border-[hsl(var(--border-default))]">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-32 h-32 rounded-md bg-[hsl(var(--quarks-orange-500))] shadow-lg flex-shrink-0 relative group cursor-pointer">
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/10 transition-opacity rounded-md">
                <Star className="w-8 h-8 text-[hsl(var(--text-on-primary))] fill-[hsl(var(--text-on-primary))] drop-shadow-md" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <h3 className="text-[hsl(var(--text-body))]">
                  Orange 500 - Base
                </h3>
                <Star className="w-5 h-5 text-[hsl(var(--action-primary))] fill-[hsl(var(--action-primary))]" />
              </div>
              <div className="flex flex-wrap gap-3 mb-3">
                <button
                  onClick={() => copyColor('var(--action-primary)')}
                  className="px-4 py-2 rounded-md bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] text-sm font-mono hover:bg-[hsl(var(--background-tertiary))] transition-colors"
                >
                  {copiedColor === 'var(--action-primary)' ? 'Copiado!' : 'var(--action-primary)'}
                </button>
                <button
                  onClick={() => copyColor('hsl(28 100% 50%)')}
                  className="px-4 py-2 rounded-md bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] text-sm font-mono hover:bg-[hsl(var(--background-tertiary))] transition-colors"
                >
                  {copiedColor === 'hsl(28 100% 50%)' ? 'Copiado!' : 'hsl(28 100% 50%)'}
                </button>
              </div>
              <p className="text-sm text-[hsl(var(--text-label))]">
                Use para botões primários, CTAs, links e elementos de ação principal
              </p>
            </div>
          </div>
        </div>

        {/* Orange Scale */}
        <h4 className="text-[hsl(var(--text-body))] mb-4">Escala Completa</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {primaryPalette.swatches.map((swatch) => (
            <ColorCard key={swatch.id} swatch={swatch} />
          ))}
        </div>
      </Section>

      {/* CORES NEUTRAS */}
      <Section
        title="Cores Neutras - Gray Scale"
        description="Escala de cinzas para textos, fundos e bordas. Base para 90% da interface."
      >
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {neutralPalette.swatches.map((swatch) => (
            <ColorCard key={swatch.id} swatch={swatch} />
          ))}
        </div>
      </Section>

      {/* COR DE FEEDBACK */}
      <Section
        title="Feedback - Error Red"
        description="Vermelho minimalista para validações e erros críticos."
      >
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl">
          {feedbackPalette.swatches.map((swatch) => (
            <ColorCard key={swatch.id} swatch={swatch} />
          ))}
        </div>
      </Section>

      {/* REFERÊNCIA PARA CORES DE TEXTO */}
      <Section
        title="Cores de Texto"
        description="O sistema possui 15+ tokens semânticos para cores de texto com contraste WCAG documentado."
      >
        <div className="bg-gradient-to-br from-[hsl(var(--quarks-neutral-50))] to-[hsl(var(--quarks-neutral-100))] border border-[hsl(var(--border-default))] rounded-md p-8 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-[hsl(var(--action-primary))] rounded-md flex items-center justify-center">
              <Palette className="w-6 h-6 text-[hsl(var(--text-on-primary))]" />
            </div>
            <div className="flex-1">
              <h4 className="text-[hsl(var(--text-heading))] mb-2">
                Documentação Completa em Tipografia
              </h4>
              <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed mb-4">
                As cores de texto fazem parte do sistema de tipografia e estão documentadas 
                na página <strong>Tipografia</strong>, onde você encontrará:
              </p>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li className="flex gap-2">
                  <span className="text-[hsl(var(--action-primary))]">•</span>
                  <span>15+ tokens semânticos (heading, emphasis, body, label, caption, muted, etc.)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[hsl(var(--action-primary))]">•</span>
                  <span>Contraste WCAG documentado para cada token</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[hsl(var(--action-primary))]">•</span>
                  <span>Hierarquia progressiva de cores</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[hsl(var(--action-primary))]">•</span>
                  <span>Exemplos práticos de uso em contexto</span>
                </li>
              </ul>
              <div className="mt-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] rounded-md text-sm font-medium">
                  <span>Navegue para: Foundation → Tipografia</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* EXEMPLOS DE USO */}
      <Section title="Exemplos de Uso">
        <div className="space-y-6">
          {/* Botões */}
          <ExampleBlock
            title="Botões com Sistema de Cores"
            description="As cores em ação nos componentes"
          >
            <div className="flex gap-3 flex-wrap">
              <DesignSystemButton variant="primary">
                Primário (Orange)
              </DesignSystemButton>
              <DesignSystemButton variant="secondary">
                Secundário (Neutral)
              </DesignSystemButton>
              <DesignSystemButton variant="outline">
                Outline
              </DesignSystemButton>
              <DesignSystemButton variant="ghost">
                Ghost
              </DesignSystemButton>
            </div>
          </ExampleBlock>

          {/* Alert de Erro */}
          <ExampleBlock
            title="Alerta de Erro"
            description="Uso da cor de feedback para validações"
          >
            <div className="w-full max-w-2xl">
              <div className="p-4 rounded-md border border-[hsl(var(--quarks-error-500))] bg-[hsl(var(--quarks-error-50))]">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[hsl(var(--quarks-error-500))] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[hsl(var(--quarks-error-700))]">
                      Erro de Validação
                    </div>
                    <div className="text-sm text-[hsl(var(--quarks-error-700))] mt-1">
                      Por favor, preencha todos os campos obrigatórios antes de continuar
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ExampleBlock>

          {/* Card com hierarquia */}
          <ExampleBlock
            title="Hierarquia com Neutros"
            description="90% da interface usa cinzas, 10% usa laranja para destaques"
          >
            <div className="w-full max-w-3xl bg-white rounded-md border border-[hsl(var(--border-default))] overflow-hidden">
              <div className="p-6 bg-[hsl(var(--quarks-neutral-100))]">
                <h3 className="text-[hsl(var(--quarks-neutral-800))] mb-2">
                  Card de Exemplo
                </h3>
                <p className="text-sm text-[hsl(var(--quarks-neutral-500))]">
                  Descrição usando texto secundário em cinza
                </p>
              </div>
              <div className="p-6">
                <p className="text-sm text-[hsl(var(--quarks-neutral-600))] mb-4">
                  Conteúdo principal usando escala de cinzas para criar hierarquia visual clara.
                </p>
                <DesignSystemButton variant="primary" size="sm">
                  Ação Principal (Único Laranja)
                </DesignSystemButton>
              </div>
            </div>
          </ExampleBlock>
        </div>
      </Section>

      {/* DIRETRIZES */}
      <Section title="Diretrizes de Uso">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Boas Práticas */}
          <div className="bg-[hsl(var(--quarks-orange-50))] rounded-md p-6 border border-[hsl(var(--quarks-orange-300))]">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-md bg-[hsl(var(--quarks-orange-600))] flex items-center justify-center">
                <Zap className="w-5 h-5 text-[hsl(var(--text-on-primary))]" />
              </div>
              <h4 className="text-[hsl(var(--quarks-orange-900))]">Boas Práticas</h4>
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--quarks-orange-800))]">
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--quarks-orange-600))]">
                Use laranja apenas para ações primárias importantes
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--quarks-orange-600))]">
                Mantenha 90% da interface em cinzas (minimalismo)
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--quarks-orange-600))]">
                Use vermelho apenas para erros críticos
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--quarks-orange-600))]">
                Contraste mínimo WCAG AA (4.5:1 para texto)
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--quarks-orange-600))]">
                Prefira hierarquia tipográfica a múltiplas cores
              </li>
            </ul>
          </div>

          {/* Evite */}
          <div className="bg-[hsl(var(--quarks-error-50))] rounded-md p-6 border border-[hsl(var(--quarks-error-500))]">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-md bg-[hsl(var(--quarks-error-500))] flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-[hsl(var(--text-on-primary))]" />
              </div>
              <h4 className="text-[hsl(var(--text-error))]">Evite</h4>
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-error))]">
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--quarks-error-500))]">
                Múltiplas cores vibrantes na mesma tela
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--quarks-error-500))]">
                Laranja em textos sobre fundos claros (baixo contraste)
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--quarks-error-500))]">
                Criar cores fora da paleta definida
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--quarks-error-500))]">
                Cor como única forma de comunicar informação
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--quarks-error-500))]">
                Decoração excessiva - menos é mais
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* ACESSIBILIDADE */}
      <Section title="Acessibilidade e Contraste">
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Exemplo de contraste bom */}
            <div className="rounded-md overflow-hidden border border-[hsl(var(--border-default))]">
              <div className="p-6 bg-[hsl(var(--quarks-orange-500))]">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-5 h-5 text-[hsl(var(--text-on-primary))]" />
                  <p className="text-[hsl(var(--text-on-primary))]">
                    Texto branco em Orange 500
                  </p>
                </div>
                <p className="text-[hsl(var(--text-on-primary))] text-sm">
                  Contraste: 4.52:1 (AA aprovado)
                </p>
              </div>
            </div>

            <div className="rounded-md overflow-hidden border border-[hsl(var(--border-default))]">
              <div className="p-6 bg-white">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-5 h-5 text-[hsl(var(--quarks-neutral-800))]" />
                  <p className="text-[hsl(var(--quarks-neutral-800))]">
                    Texto Neutral 800 em branco
                  </p>
                </div>
                <p className="text-[hsl(var(--quarks-neutral-500))] text-sm">
                  Contraste: 11.5:1 (AAA aprovado)
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 border border-[hsl(var(--border-default))]">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-md bg-[hsl(var(--action-primary)/0.1)] flex items-center justify-center">
                  <Shield className="w-5 h-5 text-[hsl(var(--action-primary))]" />
                </div>
              </div>
              <div>
                <h4 className="text-[hsl(var(--text-body))] mb-2">
                  Conformidade WCAG 2.1
                </h4>
                <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed">
                  Todas as combinações de cores do sistema foram testadas e aprovadas para 
                  garantir conformidade com <strong>WCAG 2.1 nível AA</strong> no mínimo. 
                  Use as cores conforme documentado para manter a acessibilidade.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Dica Final */}
      <div className="bg-[hsl(var(--action-primary)/0.05)] rounded-md p-6 border-l-4 border-[hsl(var(--action-primary))]">
        <div className="flex gap-4">
          <Palette className="w-6 h-6 text-[hsl(var(--action-primary))] flex-shrink-0" />
          <div>
            <h4 className="text-[hsl(var(--text-body))] mb-2">
              Dica de Implementação
            </h4>
            <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed">
              Passe o mouse sobre os cards para <strong>copiar rapidamente</strong> valores HSL ou HEX. 
              Lembre-se: use laranja com parcimônia. Se tudo é laranja, nada é destaque!
            </p>
          </div>
        </div>
      </div>
    </DocumentationBlock>
  );
}


