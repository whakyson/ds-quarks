import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock, VariantGrid, VariantItem } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemCard } from '../components/DesignSystemCard';
import { DesignSystemButton } from '../components/DesignSystemButton';
import { Zap, TrendingUp, Users, Award, ArrowRight, Heart, Star, CheckCircle2, XCircle } from 'lucide-react';

export function CardPage() {
  return (
    <DocumentationBlock
      title="Card"
      technicalName="Card"
      category="Components"
      description="Container versátil para agrupar conteúdo relacionado. Cards QUARKS utilizam rounded-md, shadows sutis e suportam variantes elevated, bordered e gradient com a paleta laranja."
    >
      {/* Anatomia */}
      <Section
        title="Anatomia"
        description="Estrutura e elementos que compõem o Card QUARKS."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-8 shadow-sm">
          <div className="space-y-6">
            <ExampleBlock>
              <DesignSystemCard 
                variant="elevated"
                icon={<Zap className="w-6 h-6 text-[hsl(var(--action-primary))]" />}
                title="Card Title"
                description="Card Description - Descrição breve do card"
              >
                <p className="text-sm text-[hsl(var(--text-label))]">
                  Conteúdo principal do card pode incluir qualquer elemento.
                </p>
              </DesignSystemCard>
            </ExampleBlock>

            <div className="pt-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Border-radius:</strong> rounded-md (4px)</li>
                <li>• <strong>Padding:</strong> Flexível (sm/md/lg/none)</li>
                <li>• <strong>Icon Container:</strong> rounded-md com background secundário</li>
                <li>• <strong>Hover:</strong> Elevação shadow-xl com translate-y</li>
                <li>• <strong>Transition:</strong> 200-300ms suave</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Variantes */}
      <Section
        title="Variantes"
        description="Cinco variantes de estilo para diferentes contextos."
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <DesignSystemCard variant="primary">
            <div className="text-center py-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-2">Primary</h4>
              <p className="text-sm text-[hsl(var(--text-label))]">
                Background primário com borda padrão
              </p>
            </div>
          </DesignSystemCard>

          <DesignSystemCard variant="secondary">
            <div className="text-center py-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-2">Secondary</h4>
              <p className="text-sm text-[hsl(var(--text-label))]">
                Background secundário neutro
              </p>
            </div>
          </DesignSystemCard>

          <DesignSystemCard variant="elevated">
            <div className="text-center py-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-2">Elevated</h4>
              <p className="text-sm text-[hsl(var(--text-label))]">
                Com shadow-lg de elevação
              </p>
            </div>
          </DesignSystemCard>

          <DesignSystemCard variant="bordered">
            <div className="text-center py-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-2">Bordered</h4>
              <p className="text-sm text-[hsl(var(--text-label))]">
                Borda laranja var(--action-primary) (2px)
              </p>
            </div>
          </DesignSystemCard>

          <DesignSystemCard variant="gradient">
            <div className="text-center py-4">
              <h4 className="text-[hsl(var(--text-on-primary))] mb-2">Gradient</h4>
              <p className="text-sm text-[hsl(var(--text-on-primary))] opacity-90">
                Gradiente laranja com texto branco
              </p>
            </div>
          </DesignSystemCard>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { DesignSystemCard } from './components/DesignSystemCard';

<DesignSystemCard variant="primary">Conteúdo</DesignSystemCard>
<DesignSystemCard variant="secondary">Conteúdo</DesignSystemCard>
<DesignSystemCard variant="elevated">Conteúdo</DesignSystemCard>
<DesignSystemCard variant="bordered">Conteúdo</DesignSystemCard>
<DesignSystemCard variant="gradient">Conteúdo</DesignSystemCard>`}
          />
        </div>
      </Section>

      {/* Padding */}
      <Section
        title="Variações de Padding"
        description="Quatro opções de espaçamento interno."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <DesignSystemCard variant="secondary" padding="sm">
            <p className="text-sm text-[hsl(var(--text-label))]">
              <strong>Small</strong> - p-4 (16px)
            </p>
          </DesignSystemCard>

          <DesignSystemCard variant="secondary" padding="md">
            <p className="text-sm text-[hsl(var(--text-label))]">
              <strong>Medium</strong> - p-6 (24px) - Padrão
            </p>
          </DesignSystemCard>

          <DesignSystemCard variant="secondary" padding="lg">
            <p className="text-sm text-[hsl(var(--text-label))]">
              <strong>Large</strong> - p-8 (32px)
            </p>
          </DesignSystemCard>

          <DesignSystemCard variant="secondary" padding="none">
            <div className="p-4">
              <p className="text-sm text-[hsl(var(--text-label))]">
                <strong>None</strong> - Sem padding (para layouts customizados)
              </p>
            </div>
          </DesignSystemCard>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemCard padding="sm">Conteúdo</DesignSystemCard>
<DesignSystemCard padding="md">Conteúdo</DesignSystemCard>
<DesignSystemCard padding="lg">Conteúdo</DesignSystemCard>
<DesignSystemCard padding="none">Conteúdo</DesignSystemCard>`}
          />
        </div>
      </Section>

      {/* Com Ícone, Título e Descrição */}
      <Section
        title="Card com Estrutura Completa"
        description="Cards com ícone, título e descrição integrados."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <DesignSystemCard
            variant="elevated"
            icon={<TrendingUp className="w-6 h-6 text-[hsl(var(--action-primary))]" />}
            title="Crescimento"
            description="Análise de performance e tendências do seu negócio"
          >
            <div className="mt-4 text-3xl font-bold text-[hsl(var(--text-emphasis))]">+24%</div>
            <p className="text-sm text-[hsl(var(--text-muted))] mt-1">vs mês anterior</p>
          </DesignSystemCard>

          <DesignSystemCard
            variant="elevated"
            icon={<Users className="w-6 h-6 text-[hsl(var(--action-primary))]" />}
            title="Usuários Ativos"
            description="Total de usuários cadastrados na plataforma"
          >
            <div className="mt-4 text-3xl font-bold text-[hsl(var(--text-emphasis))]">1.2k</div>
            <p className="text-sm text-[hsl(var(--text-muted))] mt-1">este mês</p>
          </DesignSystemCard>

          <DesignSystemCard
            variant="elevated"
            icon={<Award className="w-6 h-6 text-[hsl(var(--action-primary))]" />}
            title="Satisfação"
            description="Avaliação média dos nossos clientes"
          >
            <div className="mt-4 text-3xl font-bold text-[hsl(var(--text-emphasis))]">4.8</div>
            <p className="text-sm text-[hsl(var(--text-muted))] mt-1">de 5 estrelas</p>
          </DesignSystemCard>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemCard
  variant="elevated"
  icon={<TrendingUp className="w-6 h-6 text-[hsl(var(--action-primary))]" />}
  title="Crescimento"
  description="Análise de performance"
>
  <div className="text-3xl font-bold">+24%</div>
</DesignSystemCard>`}
          />
        </div>
      </Section>

      {/* Card Interativo com Hover */}
      <Section
        title="Cards Interativos"
        description="Cards clicáveis com efeito hover de elevação."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <DesignSystemCard
            variant="bordered"
            hover
            icon={<Zap className="w-6 h-6 text-[hsl(var(--action-primary))]" />}
            title="Energia Solar"
            description="Economize até 95% na conta de luz"
          >
            <div className="mt-4">
              <DesignSystemButton variant="outline" size="sm" fullWidth>
                Saiba Mais
              </DesignSystemButton>
            </div>
          </DesignSystemCard>

          <DesignSystemCard
            variant="bordered"
            hover
            icon={<Star className="w-6 h-6 text-[hsl(var(--action-primary))]" />}
            title="Plano Premium"
            description="Benefícios exclusivos para sua empresa"
          >
            <div className="mt-4">
              <DesignSystemButton variant="outline" size="sm" fullWidth>
                Saiba Mais
              </DesignSystemButton>
            </div>
          </DesignSystemCard>

          <DesignSystemCard
            variant="bordered"
            hover
            icon={<Heart className="w-6 h-6 text-[hsl(var(--action-primary))]" />}
            title="Suporte 24/7"
            description="Atendimento rápido quando você precisar"
          >
            <div className="mt-4">
              <DesignSystemButton variant="outline" size="sm" fullWidth>
                Saiba Mais
              </DesignSystemButton>
            </div>
          </DesignSystemCard>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemCard
  variant="bordered"
  hover // Ativa efeito hover
  icon={<Zap className="w-6 h-6 text-[hsl(var(--action-primary))]" />}
  title="Energia Solar"
  description="Economize até 95%"
>
  Conteúdo
</DesignSystemCard>`}
          />
        </div>
      </Section>

      {/* Card Gradient */}
      <Section
        title="Card Gradient (Destaque)"
        description="Variante gradient para CTAs e destaques visuais."
      >
        <ExampleBlock>
          <div className="grid md:grid-cols-2 gap-6">
            <DesignSystemCard
              variant="gradient"
              padding="lg"
              icon={<Award className="w-8 h-8" />}
              title="Oferta Especial"
              description="Aproveite 30% de desconto na instalação do seu sistema solar"
            >
              <div className="mt-6">
                <DesignSystemButton 
                  variant="secondary" 
                  size="lg"
                  icon={<ArrowRight className="w-5 h-5" />}
                  iconPosition="right"
                  fullWidth
                >
                  Aproveitar Oferta
                </DesignSystemButton>
              </div>
            </DesignSystemCard>

            <DesignSystemCard
              variant="gradient"
              padding="lg"
            >
              <div className="text-center">
                <div className="text-5xl font-bold text-[hsl(var(--text-on-primary))] mb-2">R$ 15.000</div>
                <p className="text-[hsl(var(--text-on-primary))] opacity-90 mb-1" style={{ fontSize: '14px' }}>
                  Economia média anual
                </p>
                <p className="text-[hsl(var(--text-on-primary))] opacity-75 text-sm mb-6">
                  Com sistema fotovoltaico de 5kWp
                </p>
                <DesignSystemButton variant="secondary" size="lg" fullWidth>
                  Calcular Economia
                </DesignSystemButton>
              </div>
            </DesignSystemCard>
          </div>
        </ExampleBlock>
      </Section>

      {/* Cards de Produto */}
      <Section
        title="Cards de Produto/Serviço"
        description="Layout para exibição de produtos com imagem placeholder."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <DesignSystemCard variant="elevated" padding="none" hover>
            <div className="aspect-video bg-gradient-to-br from-[hsl(var(--action-primary))] to-[hsl(var(--quarks-orange-400))]" />
            <div className="p-6">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-2">Kit Solar 5kWp</h4>
              <p className="text-sm text-[hsl(var(--text-label))] mb-4">
                Sistema completo para residências de até 4 pessoas
              </p>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-[hsl(var(--action-primary))]">R$ 18.990</span>
                <span className="text-sm text-[hsl(var(--text-muted))] line-through">R$ 22.990</span>
              </div>
              <DesignSystemButton variant="primary" size="sm" fullWidth>
                Ver Detalhes
              </DesignSystemButton>
            </div>
          </DesignSystemCard>

          <DesignSystemCard variant="elevated" padding="none" hover>
            <div className="aspect-video bg-gradient-to-br from-blue-500 to-cyan-500" />
            <div className="p-6">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-2">Kit Solar 10kWp</h4>
              <p className="text-sm text-[hsl(var(--text-label))] mb-4">
                Ideal para empresas de pequeno e médio porte
              </p>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-[hsl(var(--action-primary))]">R$ 32.990</span>
              </div>
              <DesignSystemButton variant="primary" size="sm" fullWidth>
                Ver Detalhes
              </DesignSystemButton>
            </div>
          </DesignSystemCard>

          <DesignSystemCard variant="elevated" padding="none" hover>
            <div className="aspect-video bg-gradient-to-br from-green-500 to-teal-500" />
            <div className="p-6">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-2">Kit Solar 15kWp</h4>
              <p className="text-sm text-[hsl(var(--text-label))] mb-4">
                Solução completa para grandes consumidores
              </p>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-bold text-[hsl(var(--action-primary))]">R$ 45.990</span>
              </div>
              <DesignSystemButton variant="primary" size="sm" fullWidth>
                Ver Detalhes
              </DesignSystemButton>
            </div>
          </DesignSystemCard>
        </div>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para uso do Card QUARKS."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use para agrupar informações relacionadas</li>
              <li>• Mantenha rounded-md consistente</li>
              <li>• Use hover em cards clicáveis</li>
              <li>• Combine com ícones laranja var(--action-primary)</li>
              <li>• Use variant gradient para CTAs importantes</li>
              <li>• Mantenha padding consistente em grids</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não aninhe cards dentro de cards</li>
              <li>• Não misture border-radius diferentes</li>
              <li>• Não sobrecarregue com muito conteúdo</li>
              <li>• Não use cores de fundo customizadas</li>
              <li>• Não abuse da variante gradient</li>
              <li>• Não quebre o grid com tamanhos irregulares</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* API Props */}
      <Section
        title="API / Props"
        description="Propriedades disponíveis para o DesignSystemCard."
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
                  primary | secondary | elevated | bordered | gradient
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">padding</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">md</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  sm | md | lg | none
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">hover</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">false</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Ativa efeito hover
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">icon</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">ReactNode</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Ícone opcional
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">title</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Título opcional
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">description</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Descrição opcional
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




