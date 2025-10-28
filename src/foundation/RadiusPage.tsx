import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock, VariantGrid, VariantItem } from '../shared/ExampleBlock';
import { TokenDisplay } from '../shared/TokenDisplay';
import { CodeSnippet } from '../shared/CodeSnippet';
import { CheckCircle2, XCircle } from 'lucide-react';

export function RadiusPage() {
  const radiusTokens = [
    { token: '--radius-none', value: '0', px: '0px', description: 'Sem arredondamento', isDefault: false },
    { token: '--radius-sm', value: '0.25rem', px: '4px', description: 'PADRÃO ABSOLUTO - Use em 90% dos casos', isDefault: true },
    { token: '--radius-md', value: '0.5rem', px: '8px', description: 'Arredondamento médio (uso específico)', isDefault: false },
    { token: '--radius-lg', value: '0.75rem', px: '12px', description: 'Arredondamento grande (elementos maiores)', isDefault: false },
    { token: '--radius-xl', value: '1rem', px: '16px', description: 'Arredondamento extra grande', isDefault: false },
    { token: '--radius-2xl', value: '1.5rem', px: '24px', description: 'Arredondamento muito grande (cards hero)', isDefault: false },
    { token: '--radius-3xl', value: '2rem', px: '32px', description: 'Arredondamento máximo (elementos especiais)', isDefault: false },
    { token: '--radius-full', value: '9999px', px: '9999px', description: 'Circular/Pílula (avatares, badges)', isDefault: false },
  ];

  return (
    <DocumentationBlock
      title="Arredondamentos"
      technicalName="Border Radius"
      category="Foundation"
      description="Sistema de border-radius baseado em 4px como PADRÃO ABSOLUTO. Use 4px em 90% dos casos para criar consistência máxima e identidade visual única."
    >
      {/* PADRÃO ABSOLUTO */}
      <Section
        title="Padrão Absoluto: 4px"
        description="Estabelecemos 4px (--radius-sm) como o padrão absoluto do Design System Engenharia Humana."
      >
        <div className="bg-gradient-to-br from-[hsl(var(--quarks-orange-50))] to-[hsl(var(--quarks-orange-100))] border-2 border-[hsl(var(--quarks-orange-500))] rounded-md p-8 shadow-lg mb-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-16 h-16 bg-[hsl(var(--action-primary))] rounded-sm flex items-center justify-center text-[hsl(var(--text-on-primary))] text-xl font-bold shadow-md">
              4px
            </div>
            <div className="flex-1">
              <h4 className="text-xl mb-3 text-[hsl(var(--quarks-orange-900))]">
                --radius-sm é o PADRÃO
              </h4>
              <p className="text-sm leading-relaxed text-[hsl(var(--quarks-orange-800))]">
                <strong>Regra de Ouro:</strong> Use <code className="px-2 py-0.5 bg-white rounded">4px</code> em <strong>90% dos casos</strong>. 
                Este é o radius padrão para botões, inputs, cards, badges, modals, dropdowns e praticamente todos os componentes.
                Valores maiores (8px, 12px, 16px+) são exceções para casos específicos.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-8 shadow-sm">
          <div className="space-y-6">
            <div>
              <h4 className="mb-2">Filosofia do Design System</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>4px é o Padrão:</strong> 90% dos componentes usam 4px (sutilmente arredondado)</li>
                <li>• <strong>Minimalista e Profissional:</strong> Arredondamento sutil que não chama atenção</li>
                <li>• <strong>Consistência Absoluta:</strong> Um único valor para máxima coesão</li>
                <li>• <strong>Performance Visual:</strong> Usuário reconhece o padrão instantaneamente</li>
                <li>• <strong>Identidade Única:</strong> 4px se torna a assinatura do QUARKS</li>
              </ul>
            </div>

            <div className="grid grid-cols-4 gap-4 pt-4">
              <div className="text-center space-y-2">
                <div className="bg-[hsl(var(--quarks-neutral-300))] aspect-square rounded-none opacity-50" />
                <div className="text-xs text-[hsl(var(--text-muted))]">None<br/>(raro)</div>
              </div>
              <div className="text-center space-y-2 relative">
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 text-xs px-2 py-0.5 bg-[hsl(var(--quarks-orange-500))] text-[hsl(var(--text-on-primary))] rounded-full whitespace-nowrap">
                  PADRÃO
                </div>
                <div className="bg-[hsl(var(--action-primary))] aspect-square rounded-sm shadow-md border-2 border-[hsl(var(--quarks-orange-700))]" />
                <div className="text-xs font-bold text-[hsl(var(--action-primary))]">SM (4px)<br/>90% dos casos</div>
              </div>
              <div className="text-center space-y-2">
                <div className="bg-[hsl(var(--action-primary))] aspect-square rounded-xl opacity-60" />
                <div className="text-xs text-[hsl(var(--text-muted))]">XL (16px)<br/>(exceção)</div>
              </div>
              <div className="text-center space-y-2">
                <div className="bg-[hsl(var(--action-primary))] aspect-square rounded-full opacity-60" />
                <div className="text-xs text-[hsl(var(--text-muted))]">Full<br/>(específico)</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Escala Visual */}
      <Section
        title="Escala de Arredondamento"
        description="Oito níveis de border-radius. Use --radius-sm (4px) como padrão em 90% dos casos."
      >
        <div className="space-y-4">
          {radiusTokens.map((item) => (
            <div
              key={item.token}
              className={`bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm ${
                item.isDefault ? 'ring-2 ring-[hsl(var(--quarks-orange-500))] ring-offset-2' : ''
              }`}
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Info */}
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="text-lg font-medium">
                        {item.token.replace('--radius-', 'Radius ').toUpperCase()}
                      </div>
                      {item.isDefault && (
                        <span className="text-xs px-2 py-0.5 bg-[hsl(var(--quarks-orange-500))] text-[hsl(var(--text-on-primary))] rounded-full">
                          PADRÃO
                        </span>
                      )}
                    </div>
                    <div className={`text-sm mt-1 ${item.isDefault ? 'font-medium text-[hsl(var(--quarks-orange-700))]' : 'text-[hsl(var(--text-label))]'}`}>
                      {item.description}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-xs text-[hsl(var(--text-muted))] mb-1">Token CSS</div>
                    <code className={`text-xs font-mono px-3 py-2 rounded-md block ${
                      item.isDefault 
                        ? 'bg-[hsl(var(--quarks-orange-100))] text-[hsl(var(--quarks-orange-800))] font-bold' 
                        : 'bg-[hsl(var(--background-primary))]'
                    }`}>
                      var({item.token})
                    </code>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-xs text-[hsl(var(--text-muted))] mb-1">Valor</div>
                      <code className={`text-xs font-mono px-3 py-2 rounded-md block ${
                        item.isDefault 
                          ? 'bg-[hsl(var(--quarks-orange-100))] text-[hsl(var(--quarks-orange-800))]' 
                          : 'bg-[hsl(var(--background-primary))]'
                      }`}>
                        {item.value}
                      </code>
                    </div>
                    <div>
                      <div className="text-xs text-[hsl(var(--text-muted))] mb-1">Pixels</div>
                      <code className={`text-xs font-mono px-3 py-2 rounded-md block ${
                        item.isDefault 
                          ? 'bg-[hsl(var(--quarks-orange-100))] text-[hsl(var(--quarks-orange-800))] font-bold' 
                          : 'bg-[hsl(var(--background-primary))]'
                      }`}>
                        {item.px}
                      </code>
                    </div>
                  </div>
                </div>

                {/* Preview */}
                <div className="flex items-center justify-center">
                  <div
                    className="w-40 h-40 bg-gradient-to-br from-[hsl(var(--action-primary))] to-[hsl(var(--action-primary-hover))] shadow-md flex items-center justify-center text-[hsl(var(--text-on-primary))] font-medium"
                    style={{ borderRadius: `var(${item.token})` }}
                  >
                    {item.px}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Tokens */}
      <Section
        title="Tokens de Radius"
        description="Variáveis CSS para aplicação de border-radius em seus componentes."
      >
        <div className="grid md:grid-cols-2 gap-4">
          {radiusTokens.map((item) => (
            <TokenDisplay
              key={item.token}
              cssVar={item.token}
              label={item.description}
              value={item.value}
              hsl={item.px}
              preview={
                <div
                  className="w-16 h-16 bg-[hsl(var(--action-primary))]"
                  style={{ borderRadius: `var(${item.token})` }}
                />
              }
            />
          ))}
        </div>

        <div className="mt-6 space-y-4">
          <div className="bg-[hsl(var(--quarks-orange-50))] border border-[hsl(var(--quarks-orange-300))] rounded-md p-4">
            <p className="text-sm text-[hsl(var(--quarks-orange-900))]">
              <strong>💡 Dica:</strong> Em 90% dos casos, use <code className="px-2 py-0.5 bg-white rounded text-[hsl(var(--quarks-orange-700))]">--radius-sm (4px)</code>. 
              Os demais valores são para casos específicos e excepcionais.
            </p>
          </div>

          <CodeSnippet
            language="css"
            code={`/* Border Radius Tokens */
--radius-none: 0;
--radius-sm: 0.25rem;   /* 4px PADRÃO ABSOLUTO - Use em 90% dos casos */
--radius-md: 0.5rem;    /* 8px - Exceção */
--radius-lg: 0.75rem;   /* 12px - Exceção */
--radius-xl: 1rem;      /* 16px - Exceção */
--radius-2xl: 1.5rem;   /* 24px - Cards hero */
--radius-3xl: 2rem;     /* 32px - Elementos especiais */
--radius-full: 9999px;  /* Circular - Avatares/Badges */`}
          />
        </div>
      </Section>

      {/* Aplicações por Componente */}
      <Section
        title="Aplicações por Componente"
        description="4px é o padrão. Use em todos os componentes, exceto quando houver motivo específico para exceção."
      >
        <div className="space-y-8">
          {/* Botões */}
          <div>
            <h4 className="mb-4">Botões</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center space-y-3 relative">
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10">
                  <span className="text-xs px-2 py-0.5 bg-[hsl(var(--quarks-orange-500))] text-[hsl(var(--text-on-primary))] rounded-full whitespace-nowrap">
                    PADRÃO
                  </span>
                </div>
                <button className="px-6 py-3 bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] font-medium rounded-sm w-full shadow-md">
                  Radius SM (4px)
                </button>
                <div className="text-xs font-medium text-[hsl(var(--action-primary))]">
                  Todos os botões (padrão)
                </div>
              </div>
              <div className="text-center space-y-3 opacity-50">
                <button className="px-6 py-3 bg-[hsl(var(--quarks-neutral-400))] text-[hsl(var(--text-on-primary))] font-medium rounded-xl w-full">
                  Radius XL (16px)
                </button>
                <div className="text-xs text-[hsl(var(--text-muted))]">
                  Exceção: CTAs especiais
                </div>
              </div>
              <div className="text-center space-y-3 opacity-50">
                <button className="px-6 py-3 bg-[hsl(var(--quarks-neutral-400))] text-[hsl(var(--text-on-primary))] font-medium rounded-full w-full">
                  Radius Full
                </button>
                <div className="text-xs text-[hsl(var(--text-muted))]">
                  Exceção: Floating actions
                </div>
              </div>
            </div>
          </div>

          {/* Cards */}
          <div>
            <h4 className="mb-4">Cards</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-[hsl(var(--background-secondary))] p-6 rounded-sm shadow-sm ring-2 ring-[hsl(var(--quarks-orange-500))] ring-offset-2 relative">
                <div className="absolute -top-2 -right-2">
                  <span className="text-xs px-2 py-0.5 bg-[hsl(var(--quarks-orange-500))] text-[hsl(var(--text-on-primary))] rounded-full">
                    PADRÃO
                  </span>
                </div>
                <div className="text-sm font-medium">Radius SM (4px)</div>
                <div className="text-xs text-[hsl(var(--text-label))] mt-2">
                  Todos os cards (padrão)
                </div>
              </div>
              <div className="bg-[hsl(var(--background-secondary))] p-6 rounded-2xl shadow-sm opacity-50">
                <div className="text-sm font-medium">Radius 2XL (24px)</div>
                <div className="text-xs text-[hsl(var(--text-muted))] mt-2">
                  Exceção: Cards hero/landing
                </div>
              </div>
              <div className="bg-[hsl(var(--background-secondary))] p-6 rounded-3xl shadow-sm opacity-50">
                <div className="text-sm font-medium">Radius 3XL (32px)</div>
                <div className="text-xs text-[hsl(var(--text-muted))] mt-2">
                  Exceção: Elementos especiais
                </div>
              </div>
            </div>
          </div>

          {/* Inputs */}
          <div>
            <h4 className="mb-4">Inputs e Forms</h4>
            <div className="space-y-3 max-w-md">
              <div className="relative">
                <span className="absolute -top-2 left-4 text-xs px-2 py-0.5 bg-[hsl(var(--quarks-orange-500))] text-[hsl(var(--text-on-primary))] rounded-full z-10">
                  PADRÃO
                </span>
                <input
                  type="text"
                  placeholder="Radius SM (4px) - Use em todos os inputs"
                  className="w-full px-4 py-3 bg-white border-2 border-[hsl(var(--quarks-orange-500))] rounded-sm outline-none shadow-sm"
                />
              </div>
              <input
                type="text"
                placeholder="Radius XL (16px) - Exceção rara"
                className="w-full px-4 py-3 bg-white border border-[hsl(var(--border-default))] rounded-xl outline-none opacity-50"
              />
            </div>
          </div>

          {/* Badges */}
          <div>
            <h4 className="mb-4">Badges e Tags</h4>
            <div className="flex gap-3 flex-wrap items-center">
              <span className="px-3 py-1 bg-[hsl(var(--quarks-orange-100))] text-[hsl(var(--quarks-orange-700))] text-sm rounded-sm font-medium border-2 border-[hsl(var(--quarks-orange-500))]">
                Radius SM (4px) - PADRÃO
              </span>
              <span className="px-3 py-1 bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-muted))] text-sm rounded-sm opacity-60">
                Badge padrão (4px)
              </span>
              <span className="px-3 py-1 bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-muted))] text-sm rounded-full opacity-50">
                Radius Full (exceção)
              </span>
            </div>
          </div>

          {/* Avatares */}
          <div>
            <h4 className="mb-4">Avatares</h4>
            <div className="flex gap-4 items-center flex-wrap">
              <div className="text-center">
                <div className="w-12 h-12 bg-[hsl(var(--action-primary))] rounded-sm mb-2 ring-2 ring-[hsl(var(--quarks-orange-500))] ring-offset-2" />
                <div className="text-xs font-medium text-[hsl(var(--action-primary))]">SM (4px)<br/>⭐ PADRÃO</div>
              </div>
              
              <div className="text-center opacity-50">
                <div className="w-12 h-12 bg-[hsl(var(--quarks-neutral-400))] rounded-xl mb-2" />
                <div className="text-xs text-[hsl(var(--text-muted))]">XL (16px)<br/>Exceção</div>
              </div>
              
              <div className="text-center opacity-50">
                <div className="w-12 h-12 bg-[hsl(var(--quarks-neutral-400))] rounded-full mb-2" />
                <div className="text-xs text-[hsl(var(--text-muted))]">Full<br/>Exceção</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Exemplos Práticos */}
      <Section
        title="Exemplos Práticos"
        description="Composições reais mostrando aplicação consistente de border-radius."
      >
        <div className="space-y-8">
          {/* Card Completo */}
          <div>
            <h4 className="text-[hsl(var(--text-body))] mb-4">Card de Produto</h4>
            <ExampleBlock>
              <div className="bg-[hsl(var(--background-secondary))] rounded-md shadow-sm overflow-hidden max-w-sm w-full">
                <div className="aspect-video bg-gradient-to-br from-[hsl(var(--action-primary))] to-[hsl(var(--action-primary-hover))]" />
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-[hsl(var(--text-body))]">Nome do Produto</h3>
                    <p className="text-sm text-[hsl(var(--text-label))] mt-2">
                      Descrição breve do produto com informações relevantes.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-[hsl(var(--background-primary))] text-xs rounded-full">
                      Tag 1
                    </span>
                    <span className="px-3 py-1 bg-[hsl(var(--background-primary))] text-xs rounded-full">
                      Tag 2
                    </span>
                  </div>
                  <button className="w-full px-4 py-3 bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] rounded-xl font-medium">
                    Comprar Agora
                  </button>
                </div>
              </div>
            </ExampleBlock>
          </div>

          {/* Form */}
          <div>
            <h4 className="text-[hsl(var(--text-body))] mb-4">Formulário</h4>
            <ExampleBlock>
              <div className="bg-[hsl(var(--background-secondary))] rounded-md shadow-sm p-6 max-w-md w-full">
                <h3 className="text-[hsl(var(--text-body))] mb-4">Criar Conta</h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Nome completo"
                    className="w-full px-4 py-3 bg-white border border-[hsl(var(--border-default))] rounded-xl outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-4 py-3 bg-white border border-[hsl(var(--border-default))] rounded-xl outline-none"
                  />
                  <input
                    type="password"
                    placeholder="Senha"
                    className="w-full px-4 py-3 bg-white border border-[hsl(var(--border-default))] rounded-xl outline-none"
                  />
                  <button className="w-full px-4 py-3 bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] rounded-xl font-medium">
                    Cadastrar
                  </button>
                </div>
              </div>
            </ExampleBlock>
          </div>
        </div>
      </Section>

      {/* Tabela de Uso Recomendado */}
      <Section
        title="Guia Rápido de Uso"
        description="REGRA: Use 4px em tudo. Exceções são raras e devem ser justificadas."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-[hsl(var(--background-primary))]">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-[hsl(var(--text-body))]">
                  Componente
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[hsl(var(--text-body))]">
                  Radius Recomendado
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-[hsl(var(--text-body))]">
                  Token CSS
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[hsl(var(--border-default))]">
              {[
                { component: 'Botão (todos os tipos)', radius: '4px (SM) PADRÃO', token: '--radius-sm', isDefault: true },
                { component: 'Input / Textarea', radius: '4px (SM) PADRÃO', token: '--radius-sm', isDefault: true },
                { component: 'Card (padrão)', radius: '4px (SM) PADRÃO', token: '--radius-sm', isDefault: true },
                { component: 'Badge / Tag', radius: '4px (SM) PADRÃO', token: '--radius-sm', isDefault: true },
                { component: 'Avatar (padrão)', radius: '4px (SM) PADRÃO', token: '--radius-sm', isDefault: true },
                { component: 'Modal / Dialog', radius: '4px (SM) PADRÃO', token: '--radius-sm', isDefault: true },
                { component: 'Dropdown Menu', radius: '4px (SM) PADRÃO', token: '--radius-sm', isDefault: true },
                { component: 'Toast / Notification', radius: '4px (SM) PADRÃO', token: '--radius-sm', isDefault: true },
                { component: 'Tooltip', radius: '4px (SM) PADRÃO', token: '--radius-sm', isDefault: true },
                { component: 'Tabela', radius: '4px (SM) PADRÃO', token: '--radius-sm', isDefault: true },
                { component: 'Accordion', radius: '4px (SM) PADRÃO', token: '--radius-sm', isDefault: true },
                { component: '---', radius: '---', token: '---', isDefault: false },
                { component: 'Card Hero (exceção)', radius: '24px (2XL)', token: '--radius-2xl', isDefault: false },
                { component: 'Landing Page Elements', radius: '32px (3XL)', token: '--radius-3xl', isDefault: false },
                { component: 'Floating Action Button', radius: 'Full', token: '--radius-full', isDefault: false },
                { component: 'Avatar Circular (exceção)', radius: 'Full', token: '--radius-full', isDefault: false },
              ].map((row, idx) => (
                <tr key={idx} className={row.component === '---' ? 'bg-[hsl(var(--quarks-neutral-100))]' : row.isDefault ? 'bg-[hsl(var(--quarks-orange-50))]' : ''}>
                  <td className={`px-6 py-4 text-sm ${row.isDefault ? 'font-medium' : ''}`}>
                    {row.component}
                  </td>
                  <td className={`px-6 py-4 text-sm ${row.isDefault ? 'font-medium text-[hsl(var(--quarks-orange-700))]' : 'text-[hsl(var(--text-label))]'}`}>
                    {row.radius}
                  </td>
                  <td className="px-6 py-4">
                    {row.token !== '---' && (
                      <code className={`text-xs font-mono px-2 py-1 rounded ${
                        row.isDefault 
                          ? 'bg-[hsl(var(--quarks-orange-200))] text-[hsl(var(--quarks-orange-800))] font-bold' 
                          : 'bg-[hsl(var(--background-primary))]'
                      }`}>
                        {row.token}
                      </code>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Regras absolutas para uso de border-radius no Design System."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--quarks-orange-50))] border border-[hsl(var(--quarks-orange-300))] rounded-sm p-6 shadow-sm">
            <div className="font-medium mb-3 flex items-center gap-2 text-[hsl(var(--quarks-orange-900))]">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--quarks-orange-600))]" />
              Faça (SEMPRE)
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--quarks-orange-800))]">
              <li>• <strong>Use 4px (--radius-sm) em tudo</strong> por padrão</li>
              <li>• Mantenha consistência absoluta: um radius, um design</li>
              <li>• Justifique por escrito qualquer exceção ao padrão</li>
              <li>• Aplique overflow-hidden em cards com imagem</li>
              <li>• Use o mesmo radius em estados normal/hover/focus</li>
              <li>• Documente exceções no código com comentário</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--quarks-error-50))] border border-[hsl(var(--quarks-error-500))] rounded-sm p-6 shadow-sm">
            <div className="font-medium mb-3 flex items-center gap-2 text-[hsl(var(--text-error))]">
              <XCircle className="w-5 h-5 text-[hsl(var(--quarks-error-500))]" />
              Não Faça (NUNCA)
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-error))]">
              <li>• <strong>Não use valores diferentes de 4px sem justificativa</strong></li>
              <li>• Não misture múltiplos radius na mesma interface</li>
              <li>• Não use valores arbitrários (ex: 7px, 15px, 20px)</li>
              <li>• Não copie radius de outros Design Systems</li>
              <li>• Não use radius-lg/xl/2xl por "preferência pessoal"</li>
              <li>• Não quebre a consistência visual do sistema</li>
            </ul>
          </div>
        </div>

        {/* Regra de Ouro */}
        <div className="mt-6 bg-gradient-to-r from-[hsl(var(--quarks-orange-500))] to-[hsl(var(--quarks-orange-600))] rounded-sm p-6 shadow-lg">
          <div className="text-center text-[hsl(var(--text-on-primary))]">
            <div className="text-2xl font-bold mb-2">Regra de Ouro</div>
            <div className="text-lg">
              "Quando em dúvida, use <code className="px-3 py-1 bg-white text-[hsl(var(--quarks-orange-700))] rounded-sm font-mono">4px</code>. 
              Sempre."
            </div>
            <div className="text-sm mt-3 opacity-90">
              Esta é a assinatura visual do Design System QUARKS +Energia
            </div>
          </div>
        </div>
      </Section>

      {/* Exceções Justificadas */}
      <Section
        title="Exceções Justificadas"
        description="Os únicos casos onde você pode usar valores diferentes de 4px."
      >
        <div className="space-y-4">
          <div className="bg-[hsl(var(--background-secondary))] rounded-sm p-6 border-l-4 border-[hsl(var(--quarks-orange-500))]">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-[hsl(var(--quarks-orange-100))] rounded-full flex items-center justify-center text-[hsl(var(--quarks-orange-700))] font-bold">
                1
              </div>
              <div>
                <h4 className="mb-2">Landing Pages e Marketing</h4>
                <p className="text-sm text-[hsl(var(--text-label))]">
                  Em páginas de marketing/hero sections, você pode usar <code>--radius-2xl (24px)</code> ou 
                  <code> --radius-3xl (32px)</code> para criar impacto visual. 
                  <strong> Justificativa: Criar destaque e diferenciação.</strong>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-sm p-6 border-l-4 border-[hsl(var(--quarks-orange-500))]">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-[hsl(var(--quarks-orange-100))] rounded-full flex items-center justify-center text-[hsl(var(--quarks-orange-700))] font-bold">
                2
              </div>
              <div>
                <h4 className="mb-2">Avatares e Ícones Circulares</h4>
                <p className="text-sm text-[hsl(var(--text-label))]">
                  Avatares e badges pill podem usar <code>--radius-full (9999px)</code> para ficarem perfeitamente circulares. 
                  <strong> Justificativa: Padrão universal de UI para avatares.</strong>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-sm p-6 border-l-4 border-[hsl(var(--quarks-orange-500))]">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-[hsl(var(--quarks-orange-100))] rounded-full flex items-center justify-center text-[hsl(var(--quarks-orange-700))] font-bold">
                3
              </div>
              <div>
                <h4 className="mb-2">Floating Action Buttons (FAB)</h4>
                <p className="text-sm text-[hsl(var(--text-label))]">
                  FABs podem usar <code>--radius-full</code> para serem circulares, seguindo padrão Material Design. 
                  <strong> Justificativa: Convenção estabelecida de UI.</strong>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-sm p-6 mt-6">
            <div className="flex gap-3">
              <div className="text-2xl">⚠️</div>
              <div>
                <h4 className="text-amber-900 mb-2">Processo de Aprovação de Exceções</h4>
                <p className="text-sm text-amber-800">
                  Qualquer uso de radius diferente de 4px deve ser:
                </p>
                <ol className="text-sm text-amber-800 mt-2 space-y-1 ml-4">
                  <li>1. Documentado com comentário no código explicando o motivo</li>
                  <li>2. Revisado pelo Design System Team</li>
                  <li>3. Justificado por necessidade de UX/branding específica</li>
                  <li>4. Aplicado consistentemente em contextos similares</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </DocumentationBlock>
  );
}

