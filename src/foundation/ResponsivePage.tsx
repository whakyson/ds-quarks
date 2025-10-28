import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { TokenDisplay } from '../shared/TokenDisplay';
import { DosDonts, Do, Dont, GuidelineItem } from '../shared/DosDonts';
import { Layout, Grid3x3, Maximize2, ZoomIn } from 'lucide-react';
import { DesignSystemCard } from '../components/DesignSystemCard';
import { DesignSystemBadge } from '../components/DesignSystemBadge';
import { responsiveBreakpoints, responsiveGuidelines } from './data';

export function ResponsivePage() {
  const formatRange = (min: number, max?: number) => {
    const formattedMin = `${min}px`;
    if (typeof max === 'number') {
      return `${formattedMin} – ${max}px`;
    }
    return `≥ ${formattedMin}`;
  };

  return (
    <DocumentationBlock
      title="Responsividade"
      description="Sistema de breakpoints, grid responsivo e diretrizes para experiências mobile-first."
    >
      {/* Filosofia Mobile-First */}
      <Section 
        title="Filosofia Mobile-First" 
        description="Design e desenvolvimento começam pela menor tela, expandindo progressivamente."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-8">
          <div className="grid md:grid-cols-3 gap-6">
            {responsiveGuidelines.map(({ id, title, description, icon: Icon }, index) => (
              <DesignSystemCard
                key={id}
                variant="outlined"
                className="text-center flex flex-col items-center gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-[hsl(var(--action-primary))]/10 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[hsl(var(--action-primary))]" />
                </div>
                <div className="font-medium text-[hsl(var(--text-emphasis))]">
                  {index + 1}. {title}
                </div>
                <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed">
                  {description}
                </p>
              </DesignSystemCard>
            ))}
          </div>
        </div>
      </Section>

      {/* Breakpoints */}
      <Section 
        title="Breakpoints" 
        description="Sistema de pontos de quebra baseado em Tailwind CSS para layouts responsivos."
      >
        <ExampleBlock title="Sistema de Breakpoints">
          <div className="space-y-4">
            {responsiveBreakpoints.map((bp) => (
              <DesignSystemCard
                key={bp.id}
                variant="outlined"
                className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <DesignSystemBadge variant="primary" size="sm">
                      {bp.token}
                    </DesignSystemBadge>
                    <span className="font-medium text-[hsl(var(--text-emphasis))]">
                      {bp.name}
                    </span>
                    <span className="text-xs text-[hsl(var(--text-muted))] font-mono">
                      {formatRange(bp.minWidth, bp.maxWidth)}
                    </span>
                  </div>
                  <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed">
                    {bp.description}
                  </p>
                  <p className="text-xs text-[hsl(var(--text-muted))] mt-2">
                    {bp.guidance}
                  </p>
                </div>
                <div className="flex flex-col items-start md:items-end text-sm text-[hsl(var(--text-muted))] font-mono">
                  <span>min-width: {bp.minWidth}px</span>
                  {typeof bp.maxWidth === 'number' && <span>max-width: {bp.maxWidth}px</span>}
                </div>
              </DesignSystemCard>
            ))}
          </div>
        </ExampleBlock>

        <CodeSnippet language="tsx" title="Exemplo de Uso">
{`// Mobile-first: estilo base se aplica a mobile
<div className="p-4 md:p-6 lg:p-8">
  {/* padding cresce conforme tela aumenta */}
</div>

// Grid responsivo
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* 1 coluna mobile, 2 tablet, 3 desktop */}
</div>

// Visibilidade condicional
<div className="hidden md:block">
  {/* Visível apenas em tablet+ */}
</div>

// Hook personalizado
import { useMobile } from './components/ui/use-mobile';

const isMobile = useMobile();
{isMobile ? <MobileNav /> : <DesktopNav />}`}
        </CodeSnippet>
      </Section>

      {/* Grid Responsivo */}
      <Section 
        title="Grid Responsivo" 
        description="Sistema de grid fluido com 12 colunas e gaps adaptativos."
      >
        <ExampleBlock title="Grid Adaptativo">
          <div className="space-y-6">
            {/* Exemplo visual */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <div 
                  key={i}
                  className="aspect-square bg-gradient-to-br from-[hsl(var(--quarks-orange-500))] to-[hsl(var(--quarks-orange-600))] rounded-md flex items-center justify-center text-[hsl(var(--text-on-primary))]"
                >
                  {i + 1}
                </div>
              ))}
            </div>
            <p className="text-sm text-[hsl(var(--text-label))] text-center">
              Redimensione a janela para ver o grid se adaptar: 2 colunas (mobile) → 4 colunas (tablet) → 6 colunas (desktop)
            </p>
          </div>
        </ExampleBlock>

        <TokenDisplay
          tokens={[
            { name: 'gap-4', value: '1rem (16px)', description: 'Gap base mobile' },
            { name: 'md:gap-6', value: '1.5rem (24px)', description: 'Gap tablet' },
            { name: 'lg:gap-8', value: '2rem (32px)', description: 'Gap desktop' },
          ]}
        />

        <CodeSnippet language="tsx" title="Padrões de Grid">
{`// Dashboard com sidebar responsiva
<div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-6">
  <aside className="hidden lg:block">{/* Sidebar desktop */}</aside>
  <main>{/* Conteúdo */}</main>
</div>

// Cards responsivos
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
  {cards.map(card => <Card key={card.id} {...card} />)}
</div>

// Layout assimétrico
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  <div className="md:col-span-2">{/* Conteúdo principal */}</div>
  <div>{/* Sidebar */}</div>
</div>`}
        </CodeSnippet>
      </Section>

      {/* Touch Targets */}
      <Section 
        title="Touch Targets" 
        description="Áreas de toque mínimas para garantir usabilidade em dispositivos móveis."
      >
        <ExampleBlock title="Tamanhos Mínimos">
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Correto */}
              <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6">
                <div className="flex items-center gap-2 text-[hsl(var(--action-primary))] mb-4">
                  <ZoomIn className="w-5 h-5" />
                  <span className="font-medium">Tamanho Adequado</span>
                </div>
                <div className="space-y-3">
                  <button className="w-full h-11 bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] rounded-md hover:bg-[hsl(var(--action-primary-hover))]">
                    Botão Mobile (44px altura)
                  </button>
                  <div className="flex gap-3">
                    <button className="flex-1 h-11 border-2 border-[hsl(var(--border-default))] rounded-md hover:border-[hsl(var(--action-primary))]">
                      Ação
                    </button>
                    <button className="flex-1 h-11 border-2 border-[hsl(var(--border-default))] rounded-md hover:border-[hsl(var(--action-primary))]">
                      Cancelar
                    </button>
                  </div>
                </div>
                <p className="text-sm text-[hsl(var(--text-label))] mt-4">
                  Mínimo 44×44px garante toque confortável
                </p>
              </div>

              {/* Incorreto */}
              <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6">
                <div className="flex items-center gap-2 text-red-600 mb-4">
                  <ZoomIn className="w-5 h-5" />
                  <span className="font-medium">Muito Pequeno</span>
                </div>
                <div className="space-y-3">
                  <button className="w-full h-7 bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] rounded text-sm">
                    Botão Pequeno (28px)
                  </button>
                  <div className="flex gap-2">
                    <button className="flex-1 h-7 border border-[hsl(var(--border-default))] rounded text-sm">
                      Ação
                    </button>
                    <button className="flex-1 h-7 border border-[hsl(var(--border-default))] rounded text-sm">
                      Cancelar
                    </button>
                  </div>
                </div>
                <p className="text-sm text-[hsl(var(--text-label))] mt-4">
                  Difícil de tocar, causa frustração
                </p>
              </div>
            </div>

            <div className="bg-[hsl(var(--quarks-orange-50))] dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800 rounded-md p-6">
              <h4 className="font-medium text-[hsl(var(--text-emphasis))] mb-3">
                Diretrizes de Touch Target (WCAG 2.5.5)
              </h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Mínimo absoluto:</strong> 44×44px (Apple HIG, Material Design)</li>
                <li>• <strong>Recomendado:</strong> 48×48px para ações primárias</li>
                <li>• <strong>Espaçamento:</strong> 8px mínimo entre elementos tocáveis</li>
                <li>• <strong>Ícones:</strong> Padding adicional se ícone for menor que 24px</li>
              </ul>
            </div>
          </div>
        </ExampleBlock>

        <CodeSnippet language="tsx" title="Componentes Touch-Friendly">
{`// Botão mobile-optimized
<button className="min-h-[44px] px-6 rounded-md">
  Tocar Aqui
</button>

// Lista com espaçamento adequado
<nav className="space-y-2">
  {items.map(item => (
    <a 
      key={item.id}
      className="flex items-center h-12 px-4 rounded-md hover:bg-gray-100"
    >
      {item.label}
    </a>
  ))}
</nav>

// Checkbox/Radio com área de toque estendida
<label className="flex items-center gap-3 cursor-pointer py-3">
  <input type="checkbox" className="w-5 h-5" />
  <span>Extende área de toque para todo o label</span>
</label>`}
        </CodeSnippet>
      </Section>

      {/* Navegação Mobile */}
      <Section 
        title="Navegação Mobile" 
        description="Padrões de navegação otimizados para dispositivos móveis."
      >
        <ExampleBlock title="Padrões Comuns">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Drawer */}
            <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6">
              <div className="flex items-center gap-2 mb-4">
                <Layout className="w-5 h-5 text-[hsl(var(--action-primary))]" />
                <h4 className="font-medium text-[hsl(var(--text-emphasis))]">
                  Drawer/Hambúrguer
                </h4>
              </div>
              <div className="border-2 border-[hsl(var(--border-default))] rounded-md overflow-hidden h-48">
                <div className="bg-[hsl(var(--background-primary))] p-3 border-b border-[hsl(var(--border-default))] flex items-center gap-3">
                  <div className="w-6 h-6 bg-[hsl(var(--action-primary))] rounded"></div>
                  <div className="text-sm font-medium">Menu Drawer</div>
                </div>
                <div className="p-4 space-y-2">
                  {['Home', 'Produtos', 'Serviços', 'Contato'].map((item, i) => (
                    <div key={i} className="h-8 bg-gray-100 dark:bg-gray-800 rounded"></div>
                  ))}
                </div>
              </div>
              <p className="text-sm text-[hsl(var(--text-label))] mt-3">
                Ideal para: Muitas opções de navegação
              </p>
            </div>

            {/* Bottom Navigation */}
            <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6">
              <div className="flex items-center gap-2 mb-4">
                <Grid3x3 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
                <h4 className="font-medium text-[hsl(var(--text-emphasis))]">
                  Bottom Navigation
                </h4>
              </div>
              <div className="border-2 border-[hsl(var(--border-default))] rounded-md overflow-hidden h-48 flex flex-col">
                <div className="flex-1 bg-gray-50 dark:bg-gray-900 p-4">
                  <div className="text-sm text-[hsl(var(--text-label))]">Conteúdo</div>
                </div>
                <div className="bg-[hsl(var(--background-primary))] border-t border-[hsl(var(--border-default))] p-2 flex justify-around">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className={`w-12 h-12 rounded-md flex items-center justify-center ${i === 0 ? 'bg-[hsl(var(--action-primary))]/10' : ''}`}>
                      <div className={`w-6 h-6 rounded ${i === 0 ? 'bg-[hsl(var(--action-primary))]' : 'bg-gray-400'}`}></div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-sm text-[hsl(var(--text-label))] mt-3">
                Ideal para: 3-5 seções principais
              </p>
            </div>
          </div>
        </ExampleBlock>

        <CodeSnippet language="tsx" title="Implementação com Drawer">
{`import { Sheet, SheetContent, SheetTrigger } from "./components/ui/sheet";
import { Menu } from "lucide-react";
import { useMobile } from "./components/ui/use-mobile";

function Navigation() {
  const isMobile = useMobile();

  if (isMobile) {
    return (
      <Sheet>
        <SheetTrigger asChild>
          <button className="p-2">
            <Menu className="w-6 h-6" />
          </button>
        </SheetTrigger>
        <SheetContent side="left">
          <nav className="space-y-2 mt-6">
            {menuItems.map(item => (
              <a key={item.id} className="flex items-center h-12 px-4 rounded-md">
                {item.label}
              </a>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <nav className="flex gap-6">
      {menuItems.map(item => (
        <a key={item.id}>{item.label}</a>
      ))}
    </nav>
  );
}`}
        </CodeSnippet>
      </Section>

      {/* Tipografia Responsiva */}
      <Section 
        title="Tipografia Responsiva" 
        description="Escalas de texto que se adaptam ao tamanho da tela."
      >
        <ExampleBlock title="Escala Adaptativa">
          <div className="space-y-6">
            <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6">
              <h1 className="text-[hsl(var(--text-emphasis))] mb-2">
                Display Responsivo
              </h1>
              <p className="text-sm text-[hsl(var(--text-label))] mb-6">
                Redimensione a janela para ver o texto se adaptar
              </p>
              
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-[hsl(var(--text-muted))] mb-1">Mobile → Desktop</div>
                  <div className="text-2xl md:text-4xl lg:text-5xl text-[hsl(var(--text-emphasis))]">
                    Título Principal
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[hsl(var(--text-muted))] mb-1">Subtítulo</div>
                  <div className="text-lg md:text-xl lg:text-2xl text-[hsl(var(--text-label))]">
                    Subtítulo Adaptativo
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[hsl(var(--text-muted))] mb-1">Body</div>
                  <div className="text-sm md:text-base text-[hsl(var(--text-label))] max-w-2xl">
                    Texto de corpo mantém legibilidade em todas as telas, com line-height e 
                    measure (largura de linha) otimizados para cada breakpoint.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ExampleBlock>

        <CodeSnippet language="tsx" title="Classes Responsivas">
{`// Heading responsivo
<h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
  Título que cresce com a tela
</h1>

// Body com medida otimizada
<p className="text-sm md:text-base max-w-prose">
  max-w-prose limita largura para ~65 caracteres
</p>

// Line-height adaptativo
<div className="leading-relaxed md:leading-loose">
  Espaçamento entre linhas aumenta em telas maiores
</div>`}
        </CodeSnippet>
      </Section>

      {/* Tabelas Responsivas */}
      <Section 
        title="Tabelas Responsivas" 
        description="Estratégias para exibir dados tabulares em dispositivos móveis."
      >
        <ExampleBlock title="Card Stack (Mobile)">
          <div className="space-y-4">
            {/* Desktop: Tabela normal */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full border border-[hsl(var(--border-default))] rounded-md overflow-hidden">
                <thead className="bg-[hsl(var(--background-secondary))]">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium">Nome</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Valor</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Data</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3].map((i) => (
                    <tr key={i} className="border-t border-[hsl(var(--border-default))]">
                      <td className="px-4 py-3 text-sm">Cliente {i}</td>
                      <td className="px-4 py-3 text-sm">
                        <span className="px-2 py-1 rounded text-xs bg-[hsl(var(--background-secondary))] border border-[hsl(var(--border-default))] text-[hsl(var(--text-label))]">
                          Ativo
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">R$ 1.234,56</td>
                      <td className="px-4 py-3 text-sm">27/10/2025</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile: Cards */}
            <div className="md:hidden space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-[hsl(var(--background-secondary))] rounded-md p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[hsl(var(--text-emphasis))]">Cliente {i}</span>
                    <span className="px-2 py-1 rounded text-xs bg-[hsl(var(--background-secondary))] border border-[hsl(var(--border-default))] text-[hsl(var(--text-label))]">
                      Ativo
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <div className="text-[hsl(var(--text-muted))]">Valor</div>
                      <div className="text-[hsl(var(--text-label))]">R$ 1.234,56</div>
                    </div>
                    <div>
                      <div className="text-[hsl(var(--text-muted))]">Data</div>
                      <div className="text-[hsl(var(--text-label))]">27/10/2025</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-sm text-[hsl(var(--text-label))] text-center">
              Desktop exibe tabela tradicional, mobile transforma em cards empilhados
            </p>
          </div>
        </ExampleBlock>

        <CodeSnippet language="tsx" title="Padrões de Tabela">
{`// Opção 1: Card Stack (recomendado para poucos dados)
<div className="md:hidden space-y-3">
  {data.map(row => (
    <div key={row.id} className="bg-card rounded-md p-4">
      <h4>{row.title}</h4>
      <dl className="grid grid-cols-2 gap-2 mt-2">
        <div><dt>Label</dt><dd>{row.value}</dd></div>
      </dl>
    </div>
  ))}
</div>

// Opção 2: Scroll horizontal (muitas colunas)
<div className="overflow-x-auto">
  <table className="min-w-[600px]">
    {/* Tabela completa */}
  </table>
</div>

// Opção 3: Colunas priorizadas (esconde secundárias em mobile)
<table>
  <tr>
    <td>{name}</td> {/* Sempre visível */}
    <td className="hidden md:table-cell">{details}</td>
    <td>{action}</td> {/* Sempre visível */}
  </tr>
</table>`}
        </CodeSnippet>
      </Section>

      {/* Imagens e Mídia */}
      <Section 
        title="Imagens Responsivas" 
        description="Técnicas para otimizar imagens em diferentes resoluções."
      >
        <ExampleBlock title="Aspectos e Cropping">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6">
              <h4 className="font-medium text-[hsl(var(--text-emphasis))] mb-3">
                Aspect Ratio Fixo
              </h4>
              <div className="aspect-video bg-gradient-to-br from-[hsl(var(--quarks-orange-400))] to-[hsl(var(--quarks-orange-600))] rounded-md mb-3"></div>
              <p className="text-sm text-[hsl(var(--text-label))]">
                Mantém proporção 16:9 em qualquer largura
              </p>
            </div>

            <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6">
              <h4 className="font-medium text-[hsl(var(--text-emphasis))] mb-3">
                Object Cover
              </h4>
              <div className="h-40 bg-gradient-to-br from-[hsl(var(--quarks-orange-400))] to-[hsl(var(--quarks-orange-600))] rounded-md mb-3"></div>
              <p className="text-sm text-[hsl(var(--text-label))]">
                Altura fixa, largura fluida com crop
              </p>
            </div>
          </div>
        </ExampleBlock>

        <CodeSnippet language="tsx" title="Técnicas de Imagem">
{`// Aspect ratio responsivo
<div className="aspect-video md:aspect-[21/9]">
  <img src="..." className="w-full h-full object-cover rounded-md" />
</div>

// Picture element com breakpoints
<picture>
  <source media="(min-width: 1024px)" srcSet="hero-desktop.jpg" />
  <source media="(min-width: 768px)" srcSet="hero-tablet.jpg" />
  <img src="hero-mobile.jpg" alt="Hero" className="w-full" />
</picture>

// Background adaptativo
<div 
  className="h-96 bg-cover bg-center"
  style={{
    backgroundImage: \`url(\${isMobile ? 'mobile.jpg' : 'desktop.jpg'})\`
  }}
/>`}
        </CodeSnippet>
      </Section>

      {/* Melhores Práticas */}
      <Section 
        title="Melhores Práticas" 
        description="Diretrizes essenciais para design responsivo eficaz."
      >
        <DosDonts>
          <Do title="Faça">
            <GuidelineItem>
              Comece sempre pelo mobile e expanda progressivamente (mobile-first)
            </GuidelineItem>
            <GuidelineItem>
              Teste em dispositivos reais, não apenas navegador redimensionado
            </GuidelineItem>
            <GuidelineItem>
              Use unidades fluidas (%, rem, vh/vw) ao invés de pixels fixos
            </GuidelineItem>
            <GuidelineItem>
              Garanta touch targets de no mínimo 44×44px
            </GuidelineItem>
            <GuidelineItem>
              Oculte/simplifique elementos secundários em mobile
            </GuidelineItem>
            <GuidelineItem>
              Priorize performance: lazy loading, imagens otimizadas
            </GuidelineItem>
          </Do>

          <Dont title="Evite">
            <GuidelineItem>
              Esconder funcionalidades essenciais em mobile
            </GuidelineItem>
            <GuidelineItem>
              Usar hover states como única forma de feedback (não funciona em touch)
            </GuidelineItem>
            <GuidelineItem>
              Fixar larguras em pixels para containers principais
            </GuidelineItem>
            <GuidelineItem>
              Scroll horizontal inesperado (exceto carrosséis intencionais)
            </GuidelineItem>
            <GuidelineItem>
              Textos muito pequenos (&lt;14px) sem opção de zoom
            </GuidelineItem>
            <GuidelineItem>
              Modais full-screen desnecessários em desktop
            </GuidelineItem>
          </Dont>
        </DosDonts>
      </Section>

      {/* Checklist */}
      <Section 
        title="Checklist de Responsividade" 
        description="Verificação antes de lançar uma interface."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-medium text-[hsl(var(--text-emphasis))] mb-4">
                Layout e Estrutura
              </h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>☐ Grid/layout funciona em 320px (iPhone SE)</li>
                <li>☐ Nenhum scroll horizontal inesperado</li>
                <li>☐ Imagens redimensionam proporcionalmente</li>
                <li>☐ Navegação acessível em todas as telas</li>
                <li>☐ Formulários usáveis em mobile</li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-[hsl(var(--text-emphasis))] mb-4">
                Interação e Performance
              </h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>☐ Touch targets ≥ 44px</li>
                <li>☐ Feedback visual ao tocar (não apenas hover)</li>
                <li>☐ Tabelas adaptam em mobile</li>
                <li>☐ Modais não quebram em telas pequenas</li>
                <li>☐ Testado em iOS e Android</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Tokens de Referência */}
      <Section 
        title="Tokens de Referência" 
        description="Tokens CSS para uso em componentes responsivos."
      >
        <TokenDisplay
          tokens={[
            { name: 'Container', value: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8', description: 'Container responsivo padrão' },
            { name: 'Grid Gap', value: 'gap-4 md:gap-6 lg:gap-8', description: 'Espaçamento de grid adaptativo' },
            { name: 'Padding', value: 'p-4 md:p-6 lg:p-8', description: 'Padding interno adaptativo' },
            { name: 'Touch Target', value: 'min-h-[44px] min-w-[44px]', description: 'Área mínima de toque' },
          ]}
        />
      </Section>
    </DocumentationBlock>
  );
}


