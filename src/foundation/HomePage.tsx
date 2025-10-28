import React from 'react';
import { Palette, Layers, Grid3x3, Sparkles, BookOpen, ArrowRight, Target, Zap, Eye } from 'lucide-react';

interface HomePageProps {
  onNavigate: (pageId: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const cards = [
    {
      id: 'tokens',
      icon: <Palette className="w-6 h-6" />,
      title: 'Fundamentos',
      technical: 'Foundation',
      description: 'Tokens, cores, tipografia, espaçamentos e outros elementos básicos do sistema.',
    },
    {
      id: 'button',
      icon: <Layers className="w-6 h-6" />,
      title: 'Componentes',
      technical: 'Components',
      description: 'Biblioteca completa de componentes reutilizáveis prontos para uso.',
    },
    {
      id: 'patterns-forms',
      icon: <Grid3x3 className="w-6 h-6" />,
      title: 'Padrões',
      technical: 'Patterns',
      description: 'Composições e padrões de design para casos de uso comuns.',
    },
    {
      id: 'specimen-landing',
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Exemplos',
      technical: 'Specimens',
      description: 'Páginas e layouts completos demonstrando o sistema em ação.',
    },
    {
      id: 'principles',
      icon: <BookOpen className="w-6 h-6" />,
      title: 'Diretrizes',
      technical: 'Guidelines',
      description: 'Princípios, melhores práticas e guias de uso do Design System.',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-16">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-md bg-[hsl(var(--action-primary))] shadow-lg">
          <Palette className="w-10 h-10 text-[hsl(var(--text-on-primary))]" />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-[hsl(var(--text-heading))]">
            Engenharia Humana
          </h1>
          <p className="text-xl text-[hsl(var(--text-label))] max-w-2xl mx-auto leading-relaxed">
            Design System completo da QUARKS +Energia. Biblioteca visual interativa 
            para referência e documentação no Figma.
          </p>
        </div>

        <div className="flex items-center justify-center gap-4 pt-4">
          <button
            onClick={() => onNavigate('tokens')}
            className="px-6 py-3 rounded-full bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] font-medium hover:shadow-lg transition-shadow shadow-md"
          >
            Começar com Fundamentos
          </button>
          <button
            onClick={() => onNavigate('button')}
            className="px-6 py-3 rounded-full bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-heading))] font-medium hover:shadow-md transition-shadow"
          >
            Ver Componentes
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="text-center p-6 rounded-md bg-[hsl(var(--background-secondary))] shadow-sm">
          <div className="text-4xl font-bold text-[hsl(var(--text-heading))]">100+</div>
          <div className="text-sm text-[hsl(var(--text-label))] mt-2">Tokens CSS</div>
        </div>
        <div className="text-center p-6 rounded-md bg-[hsl(var(--background-secondary))] shadow-sm">
          <div className="text-4xl font-bold text-[hsl(var(--text-heading))]">26</div>
          <div className="text-sm text-[hsl(var(--text-label))] mt-2">Componentes</div>
        </div>
        <div className="text-center p-6 rounded-md bg-[hsl(var(--background-secondary))] shadow-sm">
          <div className="text-4xl font-bold text-[hsl(var(--text-heading))]">5</div>
          <div className="text-sm text-[hsl(var(--text-label))] mt-2">Patterns</div>
        </div>
        <div className="text-center p-6 rounded-md bg-[hsl(var(--background-secondary))] shadow-sm">
          <div className="text-4xl font-bold text-[hsl(var(--text-heading))]">4</div>
          <div className="text-sm text-[hsl(var(--text-label))] mt-2">Specimens</div>
        </div>
      </div>

      {/* Navigation Cards */}
      <div className="space-y-6">
        <h2 className="text-[hsl(var(--text-heading))]">
          Explore o Design System
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {cards.map((card) => (
            <button
              key={card.id}
              onClick={() => onNavigate(card.id)}
              className="group text-left p-6 rounded-md bg-[hsl(var(--background-secondary))] hover:shadow-lg transition-all shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[hsl(var(--action-primary)/0.1)] flex-shrink-0">
                  <div className="text-[hsl(var(--action-primary))]">
                    {card.icon}
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <h3 className="text-[hsl(var(--text-heading))] text-lg">
                      {card.title}
                    </h3>
                    <code className="text-xs text-[hsl(var(--text-muted))]">
                      {card.technical}
                    </code>
                  </div>
                  <p className="text-sm text-[hsl(var(--text-label))] mt-2 leading-relaxed">
                    {card.description}
                  </p>
                  
                  <div className="flex items-center gap-2 mt-4 text-sm font-medium text-[hsl(var(--action-primary))] group-hover:gap-3 transition-all">
                    Explorar
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Principles */}
      <div className="rounded-md bg-[hsl(var(--background-secondary))] p-8 shadow-sm">
        <h2 className="text-[hsl(var(--text-heading))] mb-6">
          Princípios do Design System
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 font-medium text-[hsl(var(--text-heading))] mb-2">
              <Target className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Consistência
            </div>
            <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed">
              Experiência unificada em todos os pontos de contato através de componentes 
              e padrões reutilizáveis.
            </p>
          </div>
          
          <div>
            <div className="flex items-center gap-2 font-medium text-[hsl(var(--text-heading))] mb-2">
              <Zap className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Eficiência
            </div>
            <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed">
              Acelera o desenvolvimento com componentes prontos e documentação completa 
              para designers e desenvolvedores.
            </p>
          </div>
          
          <div>
            <div className="flex items-center gap-2 font-medium text-[hsl(var(--text-heading))] mb-2">
              <Eye className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Acessibilidade
            </div>
            <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed">
              Garantia de conformidade WCAG 2.1 nível AA em todos os componentes 
              e padrões do sistema.
            </p>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="text-center py-8">
        <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed">
          Este Design System foi desenvolvido para ser copiado e utilizado no Figma.
          <br />
          Use a documentação e os exemplos visuais como referência para suas criações.
        </p>
      </div>
    </div>
  );
}

