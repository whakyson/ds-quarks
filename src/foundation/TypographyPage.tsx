import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { Copy, Check, Type, Palette, Eye, Zap, AlertCircle, BookOpen, Layers } from 'lucide-react';
import {
  textColorGroups,
  displayStyles,
  headingStyles,
  bodyStyles,
  labelStyles,
  captionStyles,
} from './data';

export function TypographyPage() {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const copyToken = (token: string) => {
    navigator.clipboard.writeText(token);
    setCopiedToken(token);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  // Typography Card Component
  const TypographyCard = ({
    className,
    title,
    size,
    weight,
    lineHeight,
    letterSpacing,
    color,
    usage,
    example = "The quick brown fox jumps over the lazy dog",
  }: {
    className: string;
    title: string;
    size: string;
    weight: string;
    lineHeight: string;
    letterSpacing: string;
    color: string;
    usage: string;
    example?: string;
  }) => {
    return (
      <div className="bg-[hsl(var(--background-secondary))] rounded-md border border-[hsl(var(--border-default))] overflow-hidden shadow-sm hover:shadow-md transition-all">
        {/* Preview Area */}
        <div className="p-6 bg-white border-b border-[hsl(var(--border-default))]">
          <div className={className}>
            {example}
          </div>
        </div>

        {/* Details */}
        <div className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <code className="text-sm text-[hsl(var(--action-primary))]">
                  {className}
                </code>
              </div>
              <p className="text-xs text-[hsl(var(--text-caption))]">
                {usage}
              </p>
            </div>
            <button
              onClick={() => copyToken(className)}
              className="flex-shrink-0 p-2 rounded-md hover:bg-[hsl(var(--background-tertiary))] transition-colors"
              title="Copiar classe"
            >
              {copiedToken === className ? (
                <Check className="w-4 h-4 text-[hsl(var(--action-primary))]" />
              ) : (
                <Copy className="w-4 h-4 text-[hsl(var(--text-caption))]" />
              )}
            </button>
          </div>

          {/* Specs */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs pt-3 border-t border-[hsl(var(--border-subtle))]">
            <div>
              <span className="text-[hsl(var(--text-caption))]">Size:</span>
              <span className="ml-1 font-mono text-[hsl(var(--text-label))]">{size}</span>
            </div>
            <div>
              <span className="text-[hsl(var(--text-caption))]">Weight:</span>
              <span className="ml-1 font-mono text-[hsl(var(--text-label))]">{weight}</span>
            </div>
            <div>
              <span className="text-[hsl(var(--text-caption))]">Line:</span>
              <span className="ml-1 font-mono text-[hsl(var(--text-label))]">{lineHeight}</span>
            </div>
            <div>
              <span className="text-[hsl(var(--text-caption))]">Spacing:</span>
              <span className="ml-1 font-mono text-[hsl(var(--text-label))]">{letterSpacing}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Color Token Card
  const ColorTokenCard = ({
    token,
    hsl,
    contrast,
    wcag,
    usage,
  }: {
    token: string;
    hsl: string;
    contrast: string;
    wcag: string;
    usage: string;
  }) => {
    return (
      <div className="bg-[hsl(var(--background-secondary))] rounded-md border border-[hsl(var(--border-default))] overflow-hidden">
        {/* Color Preview */}
        <div className="h-16 flex items-center px-4" style={{ backgroundColor: `hsl(${hsl})` }}>
          <span className={`text-sm ${hsl.includes('18.2%') || hsl.includes('30%') ? 'text-[hsl(var(--action-primary))]' : 'text-[hsl(var(--quarks-neutral-800))]'}`}>
            Aa
          </span>
        </div>

        {/* Details */}
        <div className="p-4 space-y-2">
          <div className="flex items-center justify-between">
            <code className="text-sm text-[hsl(var(--action-primary))]">
              {token}
            </code>
            <button
              onClick={() => copyToken(`var(${token})`)}
              className="p-1.5 rounded-md hover:bg-[hsl(var(--background-tertiary))] transition-colors"
            >
              {copiedToken === `var(${token})` ? (
                <Check className="w-3.5 h-3.5 text-[hsl(var(--action-primary))]" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[hsl(var(--text-caption))]" />
              )}
            </button>
          </div>

          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-[hsl(var(--text-caption))]">Contraste:</span>
              <span className="font-mono text-[hsl(var(--text-label))]">{contrast}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[hsl(var(--text-caption))]">WCAG:</span>
              <span className={`font-medium ${wcag.includes('AAA') ? 'text-[hsl(var(--action-primary))]' : wcag.includes('AA') ? 'text-blue-600' : 'text-amber-600'}`}>
                {wcag}
              </span>
            </div>
          </div>

          <p className="text-xs text-[hsl(var(--text-caption))] pt-2 border-t border-[hsl(var(--border-subtle))]">
            {usage}
          </p>
        </div>
      </div>
    );
  };

  return (
    <DocumentationBlock
      title="Sistema de Tipografia"
      category="Foundation"
      description="Hierarquia completa com paleta de cores refinada, classes semânticas e diretrizes para todos os cenários de uso."
    >
      {/* Font Families */}
      <Section
        title="Família de Fontes"
        description="Inter para UI e conteúdo, JetBrains Mono para código"
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-md border border-[hsl(var(--border-default))] p-8 text-center">
            <div className="mb-4" style={{ fontFamily: 'var(--font-sans)', fontSize: '48px', fontWeight: 600 }}>
              Inter
            </div>
            <div className="text-[hsl(var(--text-caption))] mb-4">
              AaBbCcDd 0123456789 @#$%
            </div>
            <div className="text-sm text-[hsl(var(--text-label))]">
              Sans Serif - Interface & Conteúdo
            </div>
            <code className="inline-block mt-3 px-3 py-1 rounded-md bg-[hsl(var(--background-tertiary))] text-xs text-[hsl(var(--text-caption))]">
              var(--font-sans)
            </code>
          </div>

          <div className="bg-[hsl(var(--quarks-neutral-900))] rounded-md border border-[hsl(var(--border-default))] p-8 text-center">
            <div className="mb-4 font-mono text-[hsl(var(--action-primary))]" style={{ fontSize: '36px', fontWeight: 500 }}>
              JetBrains Mono
            </div>
            <div className="text-[hsl(var(--quarks-neutral-400))] mb-4 font-mono">
              const value = "code";
            </div>
            <div className="text-sm text-[hsl(var(--quarks-neutral-300))]">
              Monospace - Código & Dados
            </div>
            <code className="inline-block mt-3 px-3 py-1 rounded-md bg-[hsl(var(--quarks-neutral-800))] text-xs text-[hsl(var(--quarks-neutral-400))]">
              var(--font-mono)
            </code>
          </div>
        </div>
      </Section>

      {/* Paleta de Cores de Texto */}
      <Section
        title="Paleta de Cores de Texto"
        description="Paleta expandida com 15+ tokens e contraste WCAG documentado"
      >
        {textColorGroups.map((group, index) => (
          <div key={group.id} className={`mb-8 ${index === textColorGroups.length - 1 ? 'mb-0' : ''}`}>
            <h4 className="text-[hsl(var(--text-heading))] mb-1">{group.title}</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">{group.description}</p>
            <div className="grid md:grid-cols-3 gap-4">
              {group.tokens.map((token) => (
                <ColorTokenCard key={token.token} {...token} />
              ))}
            </div>
          </div>
        ))}
      </Section>

      {/* DISPLAY STYLES */}
      <Section
        title="Display Styles"
        description="Para landing pages, hero sections e marketing"
      >
        <div className="grid lg:grid-cols-2 gap-4">
          {displayStyles.map((style) => (
            <TypographyCard key={style.className} {...style} />
          ))}
        </div>
      </Section>

      {/* HEADINGS */}
      <Section
        title="Headings (H1-H6)"
        description="Para apps, dashboards e conteúdo estruturado"
      >
        <div className="grid lg:grid-cols-2 gap-4">
          {headingStyles.map((style) => (
            <TypographyCard key={style.className} {...style} />
          ))}
        </div>
      </Section>

      {/* BODY TEXT */}
      <Section
        title="Body Text"
        description="Para conteúdo principal e parágrafos"
      >
        <div className="grid lg:grid-cols-2 gap-4">
          {bodyStyles.map((style) => (
            <TypographyCard key={style.className} {...style} />
          ))}
        </div>
      </Section>

      {/* LABELS */}
      <Section
        title="Labels & UI Text"
        description="Para elementos de interface"
      >
        <div className="grid lg:grid-cols-3 gap-4">
          {labelStyles.map((style) => (
            <TypographyCard key={style.className} {...style} />
          ))}
        </div>
      </Section>

      {/* CAPTIONS */}
      <Section
        title="Captions & Metadata"
        description="Para informações auxiliares"
      >
        <div className="grid lg:grid-cols-3 gap-4">
          {captionStyles.map((style) => (
            <TypographyCard key={style.className} {...style} />
          ))}
        </div>
      </Section>

      {/* APLICAÇÕES POR COMPONENTE */}
      <Section
        title="Mapeamento de Aplicações"
        description="Onde usar cada estilo nos componentes"
      >
        <div className="grid md:grid-cols-2 gap-6">
          {/* Formulários */}
          <div className="bg-white rounded-md border border-[hsl(var(--border-default))] p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-md bg-[hsl(var(--action-primary)/0.1)] flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              </div>
              <h4 className="text-[hsl(var(--text-heading))]">Formulários</h4>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-[hsl(var(--border-subtle))]">
                <span className="text-[hsl(var(--text-caption))]">Label do campo</span>
                <code className="text-xs text-[hsl(var(--action-primary))]">text-label-lg</code>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[hsl(var(--border-subtle))]">
                <span className="text-[hsl(var(--text-caption))]">Texto do input</span>
                <code className="text-xs text-[hsl(var(--action-primary))]">text-body</code>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[hsl(var(--border-subtle))]">
                <span className="text-[hsl(var(--text-caption))]">Placeholder</span>
                <code className="text-xs text-[hsl(var(--action-primary))]">text-body + muted</code>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[hsl(var(--border-subtle))]">
                <span className="text-[hsl(var(--text-caption))]">Helper text</span>
                <code className="text-xs text-[hsl(var(--action-primary))]">text-caption-lg</code>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-[hsl(var(--text-caption))]">Mensagem de erro</span>
                <code className="text-xs text-[hsl(var(--action-primary))]">text-caption-lg + error</code>
              </div>
            </div>
          </div>

          {/* Cards */}
          <div className="bg-white rounded-md border border-[hsl(var(--border-default))] p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-md bg-[hsl(var(--action-primary)/0.1)] flex items-center justify-center">
                <Layers className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              </div>
              <h4 className="text-[hsl(var(--text-heading))]">Cards</h4>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-[hsl(var(--border-subtle))]">
                <span className="text-[hsl(var(--text-caption))]">Título do card</span>
                <code className="text-xs text-[hsl(var(--action-primary))]">text-h4</code>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[hsl(var(--border-subtle))]">
                <span className="text-[hsl(var(--text-caption))]">Subtítulo</span>
                <code className="text-xs text-[hsl(var(--action-primary))]">text-body-sm</code>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[hsl(var(--border-subtle))]">
                <span className="text-[hsl(var(--text-caption))]">Conteúdo</span>
                <code className="text-xs text-[hsl(var(--action-primary))]">text-body</code>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-[hsl(var(--text-caption))]">Footer / Meta</span>
                <code className="text-xs text-[hsl(var(--action-primary))]">text-caption-lg</code>
              </div>
            </div>
          </div>

          {/* Navegação */}
          <div className="bg-white rounded-md border border-[hsl(var(--border-default))] p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-md bg-[hsl(var(--action-primary)/0.1)] flex items-center justify-center">
                <Type className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              </div>
              <h4 className="text-[hsl(var(--text-heading))]">Navegação</h4>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-[hsl(var(--border-subtle))]">
                <span className="text-[hsl(var(--text-caption))]">Menu item</span>
                <code className="text-xs text-[hsl(var(--action-primary))]">text-label</code>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[hsl(var(--border-subtle))]">
                <span className="text-[hsl(var(--text-caption))]">Breadcrumb</span>
                <code className="text-xs text-[hsl(var(--action-primary))]">text-caption-lg</code>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[hsl(var(--border-subtle))]">
                <span className="text-[hsl(var(--text-caption))]">Tab label</span>
                <code className="text-xs text-[hsl(var(--action-primary))]">text-label</code>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-[hsl(var(--text-caption))]">Submenu</span>
                <code className="text-xs text-[hsl(var(--action-primary))]">text-body-sm</code>
              </div>
            </div>
          </div>

          {/* Dados */}
          <div className="bg-white rounded-md border border-[hsl(var(--border-default))] p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-md bg-[hsl(var(--action-primary)/0.1)] flex items-center justify-center">
                <Palette className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              </div>
              <h4 className="text-[hsl(var(--text-heading))]">Tabelas & Dados</h4>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-[hsl(var(--border-subtle))]">
                <span className="text-[hsl(var(--text-caption))]">Header</span>
                <code className="text-xs text-[hsl(var(--action-primary))]">text-label</code>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[hsl(var(--border-subtle))]">
                <span className="text-[hsl(var(--text-caption))]">Cell</span>
                <code className="text-xs text-[hsl(var(--action-primary))]">text-body-sm</code>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[hsl(var(--border-subtle))]">
                <span className="text-[hsl(var(--text-caption))]">Badge/Tag</span>
                <code className="text-xs text-[hsl(var(--action-primary))]">text-label-sm</code>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-[hsl(var(--text-caption))]">Métrica valor</span>
                <code className="text-xs text-[hsl(var(--action-primary))]">text-display-sm</code>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* DIRETRIZES DE USO */}
      <Section title="Diretrizes de Uso">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Boas Práticas */}
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 border border-[hsl(var(--border-default))]">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-md bg-[hsl(var(--action-primary))]/10 flex items-center justify-center">
                <Zap className="w-5 h-5 text-[hsl(var(--text-on-primary))]" />
              </div>
              <h4 className="text-[hsl(var(--text-emphasis))]">Boas Práticas</h4>
            </div>
            <ul className="space-y-3 text-sm text-[hsl(var(--text-label))]">
              <li className="flex gap-3">
                <span className="text-[hsl(var(--action-primary))] flex-shrink-0">✓</span>
                <span>Use classes semânticas (.text-h1, .text-body) ao invés de tamanhos diretos</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[hsl(var(--action-primary))] flex-shrink-0">✓</span>
                <span>Mantenha hierarquia clara: H1 → H2 → H3</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[hsl(var(--action-primary))] flex-shrink-0">✓</span>
                <span>Use --text-body para 80% do conteúdo</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[hsl(var(--action-primary))] flex-shrink-0">✓</span>
                <span>Verifique contraste mínimo WCAG AA (4.5:1)</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[hsl(var(--action-primary))] flex-shrink-0">✓</span>
                <span>Use line-height adequado para legibilidade</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[hsl(var(--action-primary))] flex-shrink-0">✓</span>
                <span>Prefira weights 400-600 para texto comum</span>
              </li>
            </ul>
          </div>

          {/* Evite */}
          <div className="bg-red-50 rounded-md p-6 border border-red-200">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-md bg-red-600 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-[hsl(var(--text-on-primary))]" />
              </div>
              <h4 className="text-red-900">Evite</h4>
            </div>
            <ul className="space-y-3 text-sm text-red-800">
              <li className="flex gap-3">
                <span className="text-red-600 flex-shrink-0">✗</span>
                <span>Usar múltiplos tamanhos de fonte não documentados</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-600 flex-shrink-0">✗</span>
                <span>Pular níveis de hierarquia (H1 direto para H4)</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-600 flex-shrink-0">✗</span>
                <span>Usar --text-muted em textos pequenos (&lt;18px)</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-600 flex-shrink-0">✗</span>
                <span>Cor como única forma de comunicar informação</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-600 flex-shrink-0">✗</span>
                <span>Line-height muito apertado (&lt;1.2) em parágrafos</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-600 flex-shrink-0">✗</span>
                <span>Usar weight 800 (extrabold) fora de branding</span>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* ACESSIBILIDADE */}
      <Section title="Acessibilidade WCAG">
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 border border-[hsl(var(--border-default))]">
          <div className="flex gap-4 mb-6">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 rounded-md bg-[hsl(var(--action-primary)/0.1)] flex items-center justify-center">
                <Eye className="w-6 h-6 text-[hsl(var(--action-primary))]" />
              </div>
            </div>
            <div>
              <h4 className="text-[hsl(var(--text-heading))] mb-2">
                Conformidade WCAG 2.1
              </h4>
              <p className="text-sm text-[hsl(var(--text-label))]">
                Todas as combinações de cores de texto foram testadas para garantir acessibilidade.
                Use os tokens documentados para manter conformidade.
              </p>
            </div>
          </div>

          {/* Tabela de Contraste */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[hsl(var(--border-default))]">
                  <th className="text-left py-3 px-4 text-[hsl(var(--text-label))]">Token</th>
                  <th className="text-left py-3 px-4 text-[hsl(var(--text-label))]">Contraste</th>
                  <th className="text-left py-3 px-4 text-[hsl(var(--text-label))]">WCAG</th>
                  <th className="text-left py-3 px-4 text-[hsl(var(--text-label))]">Tamanho Mínimo</th>
                </tr>
              </thead>
              <tbody className="text-[hsl(var(--text-body))]">
                <tr className="border-b border-[hsl(var(--border-subtle))]">
                  <td className="py-3 px-4"><code className="text-xs">--text-heading</code></td>
                  <td className="py-3 px-4">15.8:1</td>
                  <td className="py-3 px-4"><span className="text-[hsl(var(--action-primary))] font-medium">AAA</span></td>
                  <td className="py-3 px-4">Qualquer tamanho</td>
                </tr>
                <tr className="border-b border-[hsl(var(--border-subtle))]">
                  <td className="py-3 px-4"><code className="text-xs">--text-body</code></td>
                  <td className="py-3 px-4">15.8:1</td>
                  <td className="py-3 px-4"><span className="text-[hsl(var(--action-primary))] font-medium">AAA</span></td>
                  <td className="py-3 px-4">Qualquer tamanho</td>
                </tr>
                <tr className="border-b border-[hsl(var(--border-subtle))]">
                  <td className="py-3 px-4"><code className="text-xs">--text-subheading</code></td>
                  <td className="py-3 px-4">9.2:1</td>
                  <td className="py-3 px-4"><span className="text-[hsl(var(--action-primary))] font-medium">AAA</span></td>
                  <td className="py-3 px-4">Qualquer tamanho</td>
                </tr>
                <tr className="border-b border-[hsl(var(--border-subtle))]">
                  <td className="py-3 px-4"><code className="text-xs">--text-label</code></td>
                  <td className="py-3 px-4">4.6:1</td>
                  <td className="py-3 px-4"><span className="text-blue-600 font-medium">AA+</span></td>
                  <td className="py-3 px-4">14px normal</td>
                </tr>
                <tr className="border-b border-[hsl(var(--border-subtle))]">
                  <td className="py-3 px-4"><code className="text-xs">--text-caption</code></td>
                  <td className="py-3 px-4">4.6:1</td>
                  <td className="py-3 px-4"><span className="text-blue-600 font-medium">AA+</span></td>
                  <td className="py-3 px-4">14px normal</td>
                </tr>
                <tr className="border-b border-[hsl(var(--border-subtle))]">
                  <td className="py-3 px-4"><code className="text-xs">--text-link</code></td>
                  <td className="py-3 px-4">4.52:1</td>
                  <td className="py-3 px-4"><span className="text-blue-600 font-medium">AA</span></td>
                  <td className="py-3 px-4">16px + underline</td>
                </tr>
                <tr className="border-b border-[hsl(var(--border-subtle))]">
                  <td className="py-3 px-4"><code className="text-xs">--text-muted</code></td>
                  <td className="py-3 px-4">2.8:1</td>
                  <td className="py-3 px-4"><span className="text-amber-600 font-medium">Texto grande</span></td>
                  <td className="py-3 px-4">18px+ ou não-crítico</td>
                </tr>
                <tr>
                  <td className="py-3 px-4"><code className="text-xs">--text-disabled</code></td>
                  <td className="py-3 px-4">1.6:1</td>
                  <td className="py-3 px-4"><span className="text-red-600 font-medium">Falha</span></td>
                  <td className="py-3 px-4">Apenas estados desabilitados</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* EXEMPLOS PRÁTICOS */}
      <Section title="Exemplos de Combinações">
        <div className="space-y-6">
          {/* Dashboard Card */}
          <ExampleBlock
            title="Card de Dashboard"
            description="Hierarquia tipográfica em um widget"
          >
            <div className="bg-white rounded-md border border-[hsl(var(--border-default))] p-6 max-w-md">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-h4">Geração Solar</h3>
                <span className="text-label-sm">HOJE</span>
              </div>
              <div className="text-display-sm mb-2">
                1,247 <span className="text-body-sm text-[hsl(var(--text-caption))]">kWh</span>
              </div>
              <p className="text-body-sm text-[hsl(var(--text-caption))] mb-4">
                +12% comparado a ontem
              </p>
              <div className="text-caption text-[hsl(var(--text-caption))]">
                Última atualização: há 5 minutos
              </div>
            </div>
          </ExampleBlock>

          {/* Form Example */}
          <ExampleBlock
            title="Formulário"
            description="Tipografia em campos e labels"
          >
            <div className="bg-white rounded-md border border-[hsl(var(--border-default))] p-6 max-w-md">
              <h3 className="text-h3 mb-6">Criar Conta</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-label-lg block mb-2">Nome completo</label>
                  <input
                    type="text"
                    placeholder="Digite seu nome"
                    className="w-full px-4 py-3 rounded-md border border-[hsl(var(--border-default))] text-body placeholder:text-[hsl(var(--text-placeholder))]"
                  />
                  <p className="text-caption-lg text-[hsl(var(--text-caption))] mt-1">
                    Como você prefere ser chamado
                  </p>
                </div>
                <div>
                  <label className="text-label-lg block mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="seu@email.com"
                    className="w-full px-4 py-3 rounded-md border border-red-300 text-body placeholder:text-[hsl(var(--text-placeholder))]"
                  />
                  <p className="text-caption-lg text-[hsl(var(--text-error))] mt-1">
                    Email inválido
                  </p>
                </div>
              </div>
            </div>
          </ExampleBlock>
        </div>
      </Section>

      {/* Código de Implementação */}
      <Section title="Código de Implementação">
        <CodeSnippet
          language="tsx"
          code={`// Usando classes utilitárias
<h1 className="text-h1">Título Principal</h1>
<p className="text-body">Parágrafo de conteúdo normal.</p>
<span className="text-caption">Metadata auxiliar</span>

// Usando tokens CSS diretamente
<div style={{ 
  fontSize: 'var(--font-size-2xl)',
  fontWeight: 'var(--font-weight-semibold)',
  lineHeight: 'var(--line-height-heading)',
  color: 'hsl(var(--text-heading))'
}}>
  Custom heading
</div>

// Aplicando cores de texto
<p className="text-body">Texto principal</p>
<span className="text-caption">Secundário</span>
<a className="text-link">Link com sublinhado</a>`}
        />
      </Section>

      {/* Dica Final */}
      <div className="bg-[hsl(var(--action-primary)/0.05)] rounded-md p-6 border-l-4 border-[hsl(var(--action-primary))]">
        <div className="flex gap-4">
          <Type className="w-6 h-6 text-[hsl(var(--action-primary))] flex-shrink-0" />
          <div>
            <h4 className="text-[hsl(var(--text-heading))] mb-2">
              Dica de Implementação
            </h4>
            <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed">
              Use as <strong>classes semânticas</strong> (.text-h1, .text-body, etc) ao invés de aplicar 
              tamanhos e pesos manualmente. Isso garante consistência e facilita manutenção futura. 
              Clique no botão de copiar em cada card para usar rapidamente!
            </p>
          </div>
        </div>
      </div>
    </DocumentationBlock>
  );
}

