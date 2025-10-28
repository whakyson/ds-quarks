import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemAccordion, AccordionItem } from '../components/DesignSystemAccordion';
import { HelpCircle, Zap, Shield, DollarSign, Wrench, Clock } from 'lucide-react';

export function AccordionPage() {
  const faqItems: AccordionItem[] = [
    {
      id: 'what-is',
      title: 'O que é energia solar fotovoltaica?',
      content: (
        <div>
          <p className="mb-3">
            Energia solar fotovoltaica é a conversão direta da luz do sol em eletricidade através de painéis solares. 
            Os painéis contêm células fotovoltaicas que capturam a radiação solar e a transformam em corrente elétrica.
          </p>
          <p>
            É uma fonte de energia limpa, renovável e sustentável que pode reduzir significativamente sua conta de luz.
          </p>
        </div>
      ),
    },
    {
      id: 'how-works',
      title: 'Como funciona o sistema solar?',
      content: (
        <div>
          <p className="mb-3">
            O sistema funciona em 4 etapas principais:
          </p>
          <ol className="list-decimal list-inside space-y-2">
            <li>Painéis solares capturam a luz do sol</li>
            <li>Inversor converte corrente contínua em alternada</li>
            <li>Energia é distribuída para consumo imediato</li>
            <li>Excedente é injetado na rede elétrica</li>
          </ol>
        </div>
      ),
    },
    {
      id: 'installation',
      title: 'Quanto tempo leva a instalação?',
      content: (
        <p>
          A instalação de um sistema residencial típico leva de 1 a 3 dias úteis, dependendo do tamanho 
          e complexidade do projeto. Sistemas comerciais maiores podem levar de 1 a 2 semanas.
        </p>
      ),
    },
    {
      id: 'economy',
      title: 'Quanto vou economizar na conta de luz?',
      content: (
        <div>
          <p className="mb-3">
            A economia varia de acordo com seu consumo e o tamanho do sistema instalado. Em média, 
            nossos clientes economizam entre 50% e 95% na conta de luz.
          </p>
          <p>
            Um sistema bem dimensionado pode gerar economia mensal de R$ 300 a R$ 2.000 ou mais, 
            dependendo do consumo.
          </p>
        </div>
      ),
    },
  ];

  const featuresItems: AccordionItem[] = [
    {
      id: 'performance',
      title: 'Alta Performance',
      icon: <Zap className="w-5 h-5" />,
      content: (
        <p>
          Nossos sistemas utilizam painéis de última geração com eficiência superior a 20%, 
          garantindo máxima geração de energia mesmo em dias nublados.
        </p>
      ),
    },
    {
      id: 'warranty',
      title: 'Garantia Estendida',
      icon: <Shield className="w-5 h-5" />,
      content: (
        <p>
          Oferecemos garantia de 25 anos para os painéis solares e 10 anos para inversores, 
          além de 5 anos de garantia de instalação.
        </p>
      ),
    },
    {
      id: 'financing',
      title: 'Financiamento Facilitado',
      icon: <DollarSign className="w-5 h-5" />,
      content: (
        <p>
          Parcelamento em até 120x com taxas competitivas. Você começa a economizar desde o primeiro mês, 
          e a parcela cabe no valor que você já paga de energia.
        </p>
      ),
    },
    {
      id: 'maintenance',
      title: 'Manutenção Simples',
      icon: <Wrench className="w-5 h-5" />,
      content: (
        <p>
          Sistemas solares requerem manutenção mínima. Limpeza semestral dos painéis e inspeção anual 
          são suficientes para manter o sistema funcionando perfeitamente.
        </p>
      ),
    },
  ];

  return (
    <DocumentationBlock
      title="Accordion"
      technicalName="Accordion"
      category="Components"
      description="Painéis expansíveis para organizar conteúdo colapsável. Accordion QUARKS tem duas variantes e usa cor laranja var(--action-primary) para estados ativos."
    >
      {/* Anatomia */}
      <Section
        title="Anatomia"
        description="Estrutura e elementos que compõem o Accordion QUARKS."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-8 shadow-sm">
          <div className="space-y-6">
            <ExampleBlock>
              <DesignSystemAccordion
                items={faqItems.slice(0, 2)}
                defaultOpen="what-is"
              />
            </ExampleBlock>

            <div className="pt-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Border-radius:</strong> rounded-lg nos containers</li>
                <li>• <strong>Ícone:</strong> ChevronDown rotaciona 180° quando aberto</li>
                <li>• <strong>Cor ativa:</strong> Título e ícone ficam var(--action-primary)</li>
                <li>• <strong>Hover:</strong> Background secondary no header</li>
                <li>• <strong>Animação:</strong> Expansão suave com max-height</li>
                <li>• <strong>Variantes:</strong> default (único container) e separated (cards)</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Variantes */}
      <Section
        title="Variantes"
        description="Dois estilos visuais: default e separated."
      >
        <div className="space-y-8">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Default (Container Único)</h4>
            <p className="text-[hsl(var(--text-label))] text-sm mb-4">
              Todos os itens em um único container com divisores internos.
            </p>
            <ExampleBlock>
              <DesignSystemAccordion
                items={faqItems.slice(0, 3)}
                variant="default"
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Separated (Cards Individuais)</h4>
            <p className="text-[hsl(var(--text-label))] text-sm mb-4">
              Cada item é um card separado com shadow quando aberto.
            </p>
            <ExampleBlock>
              <DesignSystemAccordion
                items={faqItems.slice(0, 3)}
                variant="separated"
              />
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { DesignSystemAccordion } from './components/DesignSystemAccordion';

const items = [
  { 
    id: '1', 
    title: 'Item 1', 
    content: <div>Content 1</div> 
  },
  { 
    id: '2', 
    title: 'Item 2', 
    content: <div>Content 2</div> 
  },
];

// Default (container único)
<DesignSystemAccordion items={items} variant="default" />

// Separated (cards)
<DesignSystemAccordion items={items} variant="separated" />`}
          />
        </div>
      </Section>

      {/* Tipos de Expansão */}
      <Section
        title="Tipos de Expansão"
        description="Single (apenas um aberto) ou Multiple (vários abertos)."
      >
        <div className="space-y-8">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Single (Padrão)</h4>
            <p className="text-[hsl(var(--text-label))] text-sm mb-4">
              Apenas um item pode estar aberto por vez. Ideal para FAQs.
            </p>
            <ExampleBlock>
              <DesignSystemAccordion
                items={faqItems}
                type="single"
                defaultOpen="what-is"
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Multiple</h4>
            <p className="text-[hsl(var(--text-label))] text-sm mb-4">
              Múltiplos itens podem estar abertos simultaneamente.
            </p>
            <ExampleBlock>
              <DesignSystemAccordion
                items={featuresItems}
                type="multiple"
                defaultOpen={['performance', 'warranty']}
                variant="separated"
              />
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`// Single (padrão)
<DesignSystemAccordion 
  items={items} 
  type="single"
  defaultOpen="item-1"
/>

// Multiple
<DesignSystemAccordion 
  items={items} 
  type="multiple"
  defaultOpen={['item-1', 'item-2']}
/>`}
          />
        </div>
      </Section>

      {/* Com Ícones */}
      <Section
        title="Accordion com Ícones"
        description="Adicione ícones para melhorar a compreensão."
      >
        <ExampleBlock>
          <DesignSystemAccordion
            items={featuresItems}
            variant="separated"
            type="single"
          />
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { Zap, Shield } from 'lucide-react';

const items = [
  { 
    id: 'performance', 
    title: 'Alta Performance',
    icon: <Zap className="w-5 h-5" />,
    content: <p>Painéis de última geração...</p>
  },
  { 
    id: 'warranty', 
    title: 'Garantia Estendida',
    icon: <Shield className="w-5 h-5" />,
    content: <p>25 anos de garantia...</p>
  },
];

<DesignSystemAccordion items={items} />`}
          />
        </div>
      </Section>

      {/* Com Itens Desabilitados */}
      <Section
        title="Itens Desabilitados"
        description="Desabilite itens específicos quando necessário."
      >
        <ExampleBlock>
          <DesignSystemAccordion
            items={[
              {
                id: 'basic',
                title: 'Recursos Básicos (Disponível)',
                content: <p>Conteúdo dos recursos básicos...</p>,
              },
              {
                id: 'pro',
                title: 'Recursos Pro (Requer Upgrade)',
                content: <p>Conteúdo bloqueado</p>,
                disabled: true,
              },
              {
                id: 'enterprise',
                title: 'Recursos Empresariais (Em breve)',
                content: <p>Em desenvolvimento</p>,
                disabled: true,
              },
            ]}
            variant="separated"
          />
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`const items = [
  { 
    id: 'available', 
    title: 'Disponível', 
    content: <div>...</div> 
  },
  { 
    id: 'locked', 
    title: 'Bloqueado', 
    content: <div>...</div>, 
    disabled: true 
  },
];

<DesignSystemAccordion items={items} />`}
          />
        </div>
      </Section>

      {/* Exemplo: FAQ */}
      <Section
        title="Exemplo: FAQ (Perguntas Frequentes)"
        description="Uso clássico do accordion para dúvidas."
      >
        <ExampleBlock>
          <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-8">
            <div className="text-center mb-8">
              <HelpCircle className="w-12 h-12 mx-auto text-[hsl(var(--action-primary))] mb-4" />
              <h3 className="text-[hsl(var(--text-emphasis))] mb-2">Perguntas Frequentes</h3>
              <p className="text-[hsl(var(--text-label))] text-sm">
                Tire suas dúvidas sobre energia solar
              </p>
            </div>
            
            <DesignSystemAccordion
              items={faqItems}
              type="single"
              variant="default"
            />
          </div>
        </ExampleBlock>
      </Section>

      {/* Exemplo: Features */}
      <Section
        title="Exemplo: Lista de Funcionalidades"
        description="Apresente recursos de forma organizada."
      >
        <ExampleBlock>
          <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-8">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-2">Por que escolher QUARKS?</h3>
            <p className="text-[hsl(var(--text-label))] text-sm mb-6">
              Veja todos os benefícios do nosso sistema solar
            </p>
            
            <DesignSystemAccordion
              items={featuresItems}
              type="multiple"
              variant="separated"
              defaultOpen={['performance']}
            />
          </div>
        </ExampleBlock>
      </Section>

      {/* Exemplo: Passo a Passo */}
      <Section
        title="Exemplo: Processo de Instalação"
        description="Guia passo a passo com accordion."
      >
        <ExampleBlock>
          <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-8">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-6">Como funciona a instalação?</h3>
            
            <DesignSystemAccordion
              items={[
                {
                  id: 'step1',
                  title: 'Passo 1: Análise e Orçamento',
                  icon: <Clock className="w-5 h-5" />,
                  content: (
                    <div>
                      <p className="mb-3">
                        Nossa equipe técnica realiza uma visita ao local para avaliar o potencial solar, 
                        consumo de energia e estrutura do telhado.
                      </p>
                      <p className="text-sm text-[hsl(var(--text-muted))]">
                        Duração: 1-2 horas | Custo: Gratuito
                      </p>
                    </div>
                  ),
                },
                {
                  id: 'step2',
                  title: 'Passo 2: Projeto e Aprovação',
                  content: (
                    <div>
                      <p className="mb-3">
                        Desenvolvemos o projeto técnico e cuidamos de toda a documentação e aprovação 
                        junto à concessionária de energia.
                      </p>
                      <p className="text-sm text-[hsl(var(--text-muted))]">
                        Duração: 15-30 dias | Toda burocracia por nossa conta
                      </p>
                    </div>
                  ),
                },
                {
                  id: 'step3',
                  title: 'Passo 3: Instalação',
                  content: (
                    <div>
                      <p className="mb-3">
                        Nossa equipe especializada instala os painéis, inversores e todo o sistema elétrico 
                        com segurança e qualidade.
                      </p>
                      <p className="text-sm text-[hsl(var(--text-muted))]">
                        Duração: 1-3 dias | Garantia de 5 anos na instalação
                      </p>
                    </div>
                  ),
                },
                {
                  id: 'step4',
                  title: 'Passo 4: Vistoria e Ativação',
                  content: (
                    <div>
                      <p className="mb-3">
                        A concessionária faz a vistoria final e instala o medidor bidirecional. 
                        Seu sistema está pronto para gerar energia!
                      </p>
                      <p className="text-sm text-[hsl(var(--text-muted))]">
                        Duração: 7-15 dias após instalação | Acompanhamento QUARKS
                      </p>
                    </div>
                  ),
                },
              ]}
              type="single"
              variant="separated"
              defaultOpen="step1"
            />
          </div>
        </ExampleBlock>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para uso do Accordion QUARKS."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <span className="text-2xl">✅</span>
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use para FAQs e perguntas frequentes</li>
              <li>• Agrupe conteúdo relacionado</li>
              <li>• Use títulos claros e descritivos</li>
              <li>• Adicione ícones quando melhorar compreensão</li>
              <li>• Use single para FAQs, multiple para features</li>
              <li>• Use separated para destacar itens importantes</li>
              <li>• Mantenha conteúdo conciso</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <span className="text-2xl">❌</span>
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não use para navegação principal</li>
              <li>• Não crie listas muito longas ({'>'}10 itens)</li>
              <li>• Não omita títulos claros</li>
              <li>• Não coloque accordions dentro de accordions</li>
              <li>• Não use para conteúdo crítico (sempre visível)</li>
              <li>• Não misture variantes no mesmo grupo</li>
              <li>• Não sobrecarregue o conteúdo interno</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Accordion vs Tabs */}
      <Section
        title="Accordion vs Tabs vs Dropdown"
        description="Quando usar cada padrão."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Accordion</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Revelar/ocultar conteúdo sob demanda
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>✓ FAQ / Perguntas Frequentes</li>
              <li>✓ Detalhes de produto</li>
              <li>✓ Conteúdo hierárquico</li>
              <li>✓ Economia de espaço vertical</li>
              <li>✓ Múltiplos tópicos relacionados</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Tabs</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Navegar entre seções de conteúdo
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>✓ Conteúdo em mesmo nível</li>
              <li>✓ Dashboards multi-visão</li>
              <li>✓ Configurações agrupadas</li>
              <li>✓ Formulários multi-step</li>
              <li>✓ Apenas uma visão por vez</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Dropdown</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Selecionar uma opção de uma lista
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>✓ Menus de navegação</li>
              <li>✓ Ações contextuais</li>
              <li>✓ Filtros e ordenação</li>
              <li>✓ Configurações rápidas</li>
              <li>✓ Economia de espaço</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Acessibilidade */}
      <Section
        title="Acessibilidade"
        description="Recursos de acessibilidade integrados."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
          <ul className="space-y-3 text-sm text-[hsl(var(--text-label))]">
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Indicador visual claro:</strong> Chevron rotaciona e cores mudam
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Animação suave:</strong> Transição de altura com duration-200
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Área clicável grande:</strong> Header inteiro é clicável
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Disabled state:</strong> Cursor not-allowed e opacity 50%
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Hover feedback:</strong> Background muda para indicar interatividade
              </div>
            </li>
          </ul>
        </div>
      </Section>

      {/* API Props */}
      <Section
        title="API / Props"
        description="Propriedades disponíveis para o DesignSystemAccordion."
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
                <td className="px-6 py-4"><code className="text-xs">items</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">AccordionItem[]</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Array de itens (obrigatório)</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">type</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">single</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">single | multiple</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">defaultOpen</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string | string[]</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">ID(s) aberto(s) inicialmente</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">variant</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">default</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">default | separated</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <h4 className="text-[hsl(var(--text-emphasis))] mb-3">AccordionItem Interface</h4>
          <CodeSnippet
            language="tsx"
            code={`interface AccordionItem {
  id: string;                // ID único
  title: string;             // Título do item
  content: ReactNode;        // Conteúdo expansível
  icon?: ReactNode;          // Ícone opcional (Lucide)
  disabled?: boolean;        // Desabilitar item (opcional)
}`}
          />
        </div>
      </Section>
    </DocumentationBlock>
  );
}

