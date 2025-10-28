import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { Target, Zap, Eye, Heart, Users, Lightbulb, Shield, Rocket } from 'lucide-react';

export function PrinciplesPage() {
  const principles = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Consistência',
      technical: 'Consistency',
      description: 'Experiência unificada em todos os pontos de contato através de componentes e padrões reutilizáveis.',
      guidelines: [
        'Use sempre os tokens do Design System',
        'Mantenha padrões visuais em todas as telas',
        'Reutilize componentes existentes',
        'Siga as diretrizes de marca QUARKS',
      ],
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Eficiência',
      technical: 'Efficiency',
      description: 'Acelera o desenvolvimento com componentes prontos e documentação completa para designers e desenvolvedores.',
      guidelines: [
        'Minimize interações necessárias',
        'Otimize fluxos de trabalho',
        'Reduza tempo de carregamento',
        'Facilite ações frequentes',
      ],
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: 'Acessibilidade',
      technical: 'Accessibility',
      description: 'Garantia de conformidade WCAG 2.1 nível AA em todos os componentes e padrões do sistema.',
      guidelines: [
        'Contraste mínimo de 4.5:1 para textos',
        'Navegação por teclado em todos os componentes',
        'Labels e textos alternativos descritivos',
        'Estados de foco claramente visíveis',
      ],
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Empatia',
      technical: 'Empathy',
      description: 'Design centrado no usuário que compreende necessidades, contextos e limitações reais.',
      guidelines: [
        'Entenda o contexto do usuário',
        'Forneça feedback claro e imediato',
        'Antecipe necessidades e problemas',
        'Seja tolerante a erros',
      ],
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Colaboração',
      technical: 'Collaboration',
      description: 'Sistema que facilita o trabalho em equipe entre designers, desenvolvedores e stakeholders.',
      guidelines: [
        'Documentação clara e acessível',
        'Nomenclatura padronizada',
        'Versionamento controlado',
        'Comunicação efetiva entre times',
      ],
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Clareza',
      technical: 'Clarity',
      description: 'Interfaces claras e intuitivas que comunicam propósito e função de forma imediata.',
      guidelines: [
        'Hierarquia visual clara',
        'Linguagem simples e direta',
        'Affordances evidentes',
        'Minimize ambiguidades',
      ],
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Confiabilidade',
      technical: 'Reliability',
      description: 'Sistema robusto e previsível que inspira confiança em designers e usuários finais.',
      guidelines: [
        'Comportamentos consistentes',
        'Tratamento de erros adequado',
        'Performance estável',
        'Testes abrangentes',
      ],
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: 'Escalabilidade',
      technical: 'Scalability',
      description: 'Arquitetura flexível que cresce e se adapta às necessidades futuras da QUARKS +Energia.',
      guidelines: [
        'Componentes modulares e reutilizáveis',
        'Sistema de tokens flexível',
        'Fácil manutenção e extensão',
        'Suporte a novos casos de uso',
      ],
    },
  ];

  return (
    <DocumentationBlock
      title="Princípios de Design"
      category="Guidelines"
      description="Princípios fundamentais que guiam todas as decisões de design no sistema Engenharia Humana da QUARKS +Energia."
    >
      {/* Introdução */}
      <Section
        title="Sobre os Princípios"
        description="Estes princípios formam a base filosófica do Design System Engenharia Humana."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-8 shadow-sm">
          <p className="text-[hsl(var(--text-label))] leading-relaxed mb-4">
            Os princípios de design são diretrizes fundamentais que orientam todas as decisões 
            tomadas durante o processo de criação de interfaces na QUARKS +Energia. Eles garantem 
            que o produto final seja consistente, acessível, eficiente e centrado no usuário.
          </p>
          <p className="text-[hsl(var(--text-label))] leading-relaxed">
            Cada princípio é aplicável tanto ao design visual quanto à experiência do usuário, 
            e deve ser considerado em todas as fases do desenvolvimento de produtos digitais.
          </p>
        </div>
      </Section>

      {/* Grid de Princípios */}
      <Section
        title="Princípios Fundamentais"
        description="Os 8 pilares que sustentam o Design System Engenharia Humana."
      >
        <div className="grid md:grid-cols-2 gap-6">
          {principles.map((principle, index) => (
            <div
              key={index}
              className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="flex items-center justify-center w-16 h-16 rounded-md bg-[hsl(var(--action-primary)/0.1)] flex-shrink-0">
                  <div className="text-[hsl(var(--action-primary))]">
                    {principle.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline gap-2 flex-wrap mb-1">
                    <h3 className="text-[hsl(var(--text-emphasis))]">
                      {principle.title}
                    </h3>
                    <code className="text-xs text-[hsl(var(--text-muted))]">
                      {principle.technical}
                    </code>
                  </div>
                  <p className="text-sm text-[hsl(var(--text-label))] leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-[hsl(var(--border-default))] pt-4 mt-4">
                <h4 className="text-sm text-[hsl(var(--text-emphasis))] mb-3">
                  Diretrizes
                </h4>
                <ul className="space-y-2">
                  {principle.guidelines.map((guideline, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-[hsl(var(--text-label))] pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]"
                    >
                      {guideline}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Aplicação Prática */}
      <Section
        title="Aplicação Prática"
        description="Como aplicar estes princípios no dia a dia."
      >
        <div className="space-y-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">
              Durante o Design
            </h4>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li className="pl-4 relative before:content-['→'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Consulte sempre os tokens e componentes existentes antes de criar novos elementos
              </li>
              <li className="pl-4 relative before:content-['→'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Teste seus designs com usuários reais e considere diferentes contextos de uso
              </li>
              <li className="pl-4 relative before:content-['→'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Valide contraste e acessibilidade usando ferramentas apropriadas
              </li>
              <li className="pl-4 relative before:content-['→'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Documente decisões de design para facilitar colaboração
              </li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">
              Durante o Desenvolvimento
            </h4>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li className="pl-4 relative before:content-['→'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Utilize componentes prontos do Design System sempre que possível
              </li>
              <li className="pl-4 relative before:content-['→'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Implemente navegação por teclado e atributos ARIA corretamente
              </li>
              <li className="pl-4 relative before:content-['→'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Otimize performance e tempos de carregamento
              </li>
              <li className="pl-4 relative before:content-['→'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Teste em diferentes dispositivos e navegadores
              </li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">
              Durante Revisões
            </h4>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li className="pl-4 relative before:content-['→'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Verifique se todos os princípios foram considerados
              </li>
              <li className="pl-4 relative before:content-['→'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Confirme conformidade com padrões de acessibilidade
              </li>
              <li className="pl-4 relative before:content-['→'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Valide consistência com outros produtos QUARKS
              </li>
              <li className="pl-4 relative before:content-['→'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Solicite feedback de diferentes perspectivas
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Referências */}
      <Section
        title="Referências e Inspirações"
        description="Design Systems que inspiraram nossos princípios."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
          <div className="grid md:grid-cols-2 gap-6 text-sm text-[hsl(var(--text-label))]">
            <div>
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Design Systems</h4>
              <ul className="space-y-2">
                <li>• Material Design (Google)</li>
                <li>• Inter Design System</li>
                <li>• Carbon Design System (IBM)</li>
                <li>• Polaris (Shopify)</li>
              </ul>
            </div>
            <div>
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Frameworks e Padrões</h4>
              <ul className="space-y-2">
                <li>• WCAG 2.1 Guidelines</li>
                <li>• Atomic Design Methodology</li>
                <li>• Human Interface Guidelines</li>
                <li>• Inclusive Design Principles</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </DocumentationBlock>
  );
}
