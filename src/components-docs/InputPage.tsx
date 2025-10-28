import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock, VariantGrid, VariantItem } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemInput } from '../components/DesignSystemInput';
import { Mail, Lock, Search, User, Phone, CreditCard, Calendar, DollarSign, CheckCircle2, XCircle } from 'lucide-react';

export function InputPage() {
  return (
    <DocumentationBlock
      title="Input"
      technicalName="Input"
      category="Components"
      description="Campo de entrada de texto do Design System QUARKS. Design arredondado (rounded-md), foco com ring laranja var(--action-primary), suporte a ícones, labels, mensagens de erro e helper text."
    >
      {/* Anatomia */}
      <Section
        title="Anatomia"
        description="Estrutura e elementos que compõem o Input QUARKS."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-8 shadow-sm">
          <div className="space-y-6">
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemInput
                  label="Email"
                  placeholder="seu@email.com"
                  icon={<Mail className="w-5 h-5" />}
                  helperText="Digite seu melhor email"
                />
              </div>
            </ExampleBlock>

            <div className="pt-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Border-radius:</strong> rounded-md (4px)</li>
                <li>• <strong>Altura:</strong> h-12 (48px) consistente</li>
                <li>• <strong>Focus ring:</strong> ring-2 ring-[hsl(var(--action-primary))]</li>
                <li>• <strong>Ícone:</strong> Posicionado à esquerda (absoluto)</li>
                <li>• <strong>Estados:</strong> Normal, Focus, Error, Disabled</li>
                <li>• <strong>Typography:</strong> 16px para evitar zoom em mobile</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Estados Básicos */}
      <Section
        title="Estados"
        description="Estados visuais do input: normal, focus, error e disabled."
      >
        <div className="space-y-6">
          {/* Normal */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Normal</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemInput
                  label="Nome Completo"
                  placeholder="Digite seu nome"
                />
              </div>
            </ExampleBlock>
          </div>

          {/* Focus */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Focus (clique no input)</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemInput
                  label="Email"
                  placeholder="seu@email.com"
                  helperText="Ring laranja var(--action-primary) aparece no foco"
                />
              </div>
            </ExampleBlock>
          </div>

          {/* Error */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Error</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemInput
                  label="Email"
                  placeholder="seu@email.com"
                  error="Email inválido. Verifique o formato."
                />
              </div>
            </ExampleBlock>
          </div>

          {/* Disabled */}
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Disabled</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemInput
                  label="Campo Desabilitado"
                  placeholder="Não editável"
                  disabled
                />
              </div>
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`// Normal
<DesignSystemInput label="Nome" placeholder="Digite seu nome" />

// Error
<DesignSystemInput 
  label="Email" 
  error="Email inválido" 
/>

// Disabled
<DesignSystemInput label="Campo" disabled />`}
          />
        </div>
      </Section>

      {/* Com Ícones */}
      <Section
        title="Input com Ícones"
        description="Adição de ícones à esquerda para melhorar a compreensão."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <DesignSystemInput
            label="Email"
            placeholder="seu@email.com"
            type="email"
            icon={<Mail className="w-5 h-5" />}
          />

          <DesignSystemInput
            label="Senha"
            placeholder="••••••••"
            type="password"
            icon={<Lock className="w-5 h-5" />}
          />

          <DesignSystemInput
            label="Pesquisar"
            placeholder="Digite para pesquisar..."
            icon={<Search className="w-5 h-5" />}
          />

          <DesignSystemInput
            label="Telefone"
            placeholder="(11) 99999-9999"
            type="text"
            icon={<Phone className="w-5 h-5" />}
          />

          <DesignSystemInput
            label="Nome do Titular"
            placeholder="Nome no cartão"
            icon={<CreditCard className="w-5 h-5" />}
          />

          <DesignSystemInput
            label="Data de Nascimento"
            placeholder="dd/mm/aaaa"
            icon={<Calendar className="w-5 h-5" />}
          />
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { Mail, Lock, Search } from 'lucide-react';

<DesignSystemInput
  label="Email"
  placeholder="seu@email.com"
  type="email"
  icon={<Mail className="w-5 h-5" />}
/>`}
          />
        </div>
      </Section>

      {/* Tipos de Input */}
      <Section
        title="Tipos de Input"
        description="Suporta text, email, password e number."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <DesignSystemInput
            label="Text"
            placeholder="Campo de texto padrão"
            type="text"
            icon={<User className="w-5 h-5" />}
          />

          <DesignSystemInput
            label="Email"
            placeholder="email@exemplo.com"
            type="email"
            icon={<Mail className="w-5 h-5" />}
          />

          <DesignSystemInput
            label="Password"
            placeholder="••••••••"
            type="password"
            icon={<Lock className="w-5 h-5" />}
          />

          <DesignSystemInput
            label="Number"
            placeholder="0"
            type="number"
            icon={<DollarSign className="w-5 h-5" />}
          />
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemInput type="text" label="Texto" />
<DesignSystemInput type="email" label="Email" />
<DesignSystemInput type="password" label="Senha" />
<DesignSystemInput type="number" label="Número" />`}
          />
        </div>
      </Section>

      {/* Helper Text e Error */}
      <Section
        title="Helper Text e Mensagens de Erro"
        description="Orientações e feedback visual para o usuário."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Helper Text (Orientação)</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemInput
                  label="Senha"
                  placeholder="Digite sua senha"
                  type="password"
                  icon={<Lock className="w-5 h-5" />}
                  helperText="Mínimo 8 caracteres, 1 letra maiúscula e 1 número"
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Error (Validação)</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemInput
                  label="Email"
                  placeholder="seu@email.com"
                  type="email"
                  icon={<Mail className="w-5 h-5" />}
                  error="Por favor, insira um email válido"
                />
              </div>
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`// Helper Text
<DesignSystemInput
  label="Senha"
  helperText="Mínimo 8 caracteres"
/>

// Error (sobrescreve helperText)
<DesignSystemInput
  label="Email"
  error="Email inválido"
/>`}
          />
        </div>
      </Section>

      {/* Full Width */}
      <Section
        title="Largura Completa"
        description="Input que ocupa 100% da largura do container."
      >
        <ExampleBlock>
          <div className="space-y-4">
            <DesignSystemInput
              label="Nome Completo"
              placeholder="Digite seu nome completo"
              fullWidth
            />
            <DesignSystemInput
              label="Email"
              placeholder="seu@email.com"
              type="email"
              icon={<Mail className="w-5 h-5" />}
              fullWidth
            />
            <DesignSystemInput
              label="Telefone"
              placeholder="(11) 99999-9999"
              icon={<Phone className="w-5 h-5" />}
              fullWidth
            />
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemInput
  label="Nome Completo"
  placeholder="Digite seu nome"
  fullWidth
/>`}
          />
        </div>
      </Section>

      {/* Formulário Completo */}
      <Section
        title="Exemplo: Formulário de Cadastro"
        description="Composição completa de inputs em um formulário."
      >
        <ExampleBlock>
          <div className="w-full max-w-2xl bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-8">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-6">Criar Conta</h3>
            
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <DesignSystemInput
                  label="Nome"
                  placeholder="Seu nome"
                  icon={<User className="w-5 h-5" />}
                />
                <DesignSystemInput
                  label="Sobrenome"
                  placeholder="Seu sobrenome"
                  icon={<User className="w-5 h-5" />}
                />
              </div>

              <DesignSystemInput
                label="Email"
                placeholder="seu@email.com"
                type="email"
                icon={<Mail className="w-5 h-5" />}
                fullWidth
              />

              <DesignSystemInput
                label="Telefone"
                placeholder="(11) 99999-9999"
                icon={<Phone className="w-5 h-5" />}
                fullWidth
              />

              <DesignSystemInput
                label="Senha"
                placeholder="••••••••"
                type="password"
                icon={<Lock className="w-5 h-5" />}
                helperText="Mínimo 8 caracteres, 1 letra maiúscula e 1 número"
                fullWidth
              />

              <DesignSystemInput
                label="Confirmar Senha"
                placeholder="••••••••"
                type="password"
                icon={<Lock className="w-5 h-5" />}
                fullWidth
              />
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para uso do Input QUARKS."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use labels claros e descritivos</li>
              <li>• Adicione ícones quando melhorar compreensão</li>
              <li>• Use helperText para orientações</li>
              <li>• Mostre erros de validação claramente</li>
              <li>• Use type apropriado (email, password, number)</li>
              <li>• Mantenha rounded-lg consistente</li>
              <li>• Use fullWidth em formulários verticais</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não omita labels (use placeholder só como exemplo)</li>
              <li>• Não use placeholders como labels</li>
              <li>• Não misture border-radius diferentes</li>
              <li>• Não use font-size menor que 16px (zoom mobile)</li>
              <li>• Não abuse de ícones desnecessários</li>
              <li>• Não deixe erros sem mensagem explicativa</li>
              <li>• Não altere cores do focus ring</li>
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
                <strong className="text-[hsl(var(--text-emphasis))]">Labels semânticos:</strong> Todo input possui label associado
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Focus visível:</strong> Ring laranja var(--action-primary) bem definido
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Mensagens de erro:</strong> Cor vermelha e texto descritivo
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Type attribute:</strong> Correto para cada tipo de dado
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Disabled state:</strong> Cursor not-allowed e visual claro
              </div>
            </li>
          </ul>
        </div>
      </Section>

      {/* API Props */}
      <Section
        title="API / Props"
        description="Propriedades disponíveis para o DesignSystemInput."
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
                <td className="px-6 py-4"><code className="text-xs">label</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Label do input
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">placeholder</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Placeholder
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">type</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">text</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  text | email | password | number
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">icon</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">ReactNode</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Ícone opcional (Lucide)
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">error</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Mensagem de erro
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">helperText</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Texto de ajuda
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">disabled</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">false</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Desabilita o input
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">fullWidth</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">false</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Largura 100%
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
    </DocumentationBlock>
  );
}


