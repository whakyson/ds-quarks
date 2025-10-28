import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemTextarea } from '../components/DesignSystemTextarea';
import { CheckCircle2, XCircle } from 'lucide-react';

export function TextareaPage() {
  const [comment, setComment] = useState("");
  const [description, setDescription] = useState("");

  return (
    <DocumentationBlock
      title="Textarea"
      technicalName="Textarea"
      category="Components"
      description="Campo de texto multi-linha para entradas longas. Textareas QUARKS utilizam rounded-lg, suportam resize e têm validação integrada."
    >
      {/* Anatomia */}
      <Section
        title="Anatomia"
        description="Estrutura e elementos que compõem o Textarea QUARKS."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-8 shadow-sm">
          <div className="space-y-6">
            <ExampleBlock>
              <DesignSystemTextarea
                label="Comentário"
                placeholder="Digite seu comentário aqui..."
                fullWidth
              />
            </ExampleBlock>

            <div className="pt-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Border-radius:</strong> rounded-md (4px)</li>
                <li>• <strong>Min-height:</strong> 120px (padrão)</li>
                <li>• <strong>Padding:</strong> px-4 py-3</li>
                <li>• <strong>Focus ring:</strong> ring-2 ring-[hsl(var(--action-primary))]</li>
                <li>• <strong>Resize:</strong> vertical (padrão), none, horizontal, both</li>
                <li>• <strong>Estados:</strong> default, focus, error, disabled</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Estados */}
      <Section
        title="Estados"
        description="Estados visuais: default, focus, error, disabled."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Default</h4>
            <ExampleBlock>
              <DesignSystemTextarea
                label="Descrição do Projeto"
                placeholder="Descreva os detalhes do projeto solar..."
                fullWidth
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Com Valor</h4>
            <ExampleBlock>
              <DesignSystemTextarea
                label="Comentário"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Digite aqui..."
                fullWidth
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Com Erro</h4>
            <ExampleBlock>
              <DesignSystemTextarea
                label="Observações"
                error="Este campo é obrigatório"
                placeholder="Digite suas observações..."
                fullWidth
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Desabilitado</h4>
            <ExampleBlock>
              <DesignSystemTextarea
                label="Campo Bloqueado"
                value="Este campo está desabilitado"
                disabled
                fullWidth
              />
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { DesignSystemTextarea } from './components/DesignSystemTextarea';
import { useState } from 'react';

const [value, setValue] = useState("");

// Default
<DesignSystemTextarea
  label="Descrição"
  placeholder="Digite aqui..."
  fullWidth
/>

// Controlado
<DesignSystemTextarea
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>

// Com erro
<DesignSystemTextarea
  error="Campo obrigatório"
/>

// Desabilitado
<DesignSystemTextarea disabled />`}
          />
        </div>
      </Section>

      {/* Com Helper Text */}
      <Section
        title="Com Helper Text"
        description="Adicione texto de ajuda abaixo do campo."
      >
        <ExampleBlock>
          <DesignSystemTextarea
            label="Descrição do Sistema"
            helperText="Descreva as características técnicas do sistema solar a ser instalado"
            placeholder="Ex: Sistema residencial de 10kWp com 25 painéis..."
            fullWidth
          />
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemTextarea
  label="Descrição"
  helperText="Texto de ajuda que aparece abaixo do campo"
  fullWidth
/>`}
          />
        </div>
      </Section>

      {/* Opções de Resize */}
      <Section
        title="Opções de Resize"
        description="Controle como o usuário pode redimensionar o textarea."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Vertical (Padrão)</h4>
            <ExampleBlock>
              <DesignSystemTextarea
                label="Resize Vertical"
                placeholder="Pode redimensionar verticalmente..."
                resize="vertical"
                fullWidth
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">None (Fixo)</h4>
            <ExampleBlock>
              <DesignSystemTextarea
                label="Tamanho Fixo"
                placeholder="Não pode redimensionar..."
                resize="none"
                fullWidth
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Horizontal</h4>
            <ExampleBlock>
              <DesignSystemTextarea
                label="Resize Horizontal"
                placeholder="Pode redimensionar horizontalmente..."
                resize="horizontal"
                fullWidth
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Both (Ambos)</h4>
            <ExampleBlock>
              <DesignSystemTextarea
                label="Resize Livre"
                placeholder="Pode redimensionar em qualquer direção..."
                resize="both"
                fullWidth
              />
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemTextarea resize="vertical" />  // Padrão
<DesignSystemTextarea resize="none" />       // Fixo
<DesignSystemTextarea resize="horizontal" /> // Horizontal
<DesignSystemTextarea resize="both" />       // Ambos`}
          />
        </div>
      </Section>

      {/* Altura Customizada */}
      <Section
        title="Altura Customizada"
        description="Defina altura mínima via rows ou style."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Pequeno (3 linhas)</h4>
            <ExampleBlock>
              <DesignSystemTextarea
                label="Comentário Breve"
                placeholder="Escreva um comentário curto..."
                rows={3}
                fullWidth
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Médio (6 linhas - padrão)</h4>
            <ExampleBlock>
              <DesignSystemTextarea
                label="Descrição"
                placeholder="Descrição média..."
                rows={6}
                fullWidth
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Grande (10 linhas)</h4>
            <ExampleBlock>
              <DesignSystemTextarea
                label="Relatório Detalhado"
                placeholder="Escreva um relatório completo..."
                rows={10}
                fullWidth
              />
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemTextarea rows={3} />  // Pequeno
<DesignSystemTextarea rows={6} />  // Médio
<DesignSystemTextarea rows={10} /> // Grande`}
          />
        </div>
      </Section>

      {/* Contador de Caracteres */}
      <Section
        title="Com Contador de Caracteres"
        description="Implemente contador com maxLength."
      >
        <ExampleBlock>
          <DesignSystemTextarea
            label="Bio"
            placeholder="Conte-nos sobre você..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={200}
            helperText={`${description.length}/200 caracteres`}
            fullWidth
          />
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`const [text, setText] = useState("");
const MAX_LENGTH = 200;

<DesignSystemTextarea
  value={text}
  onChange={(e) => setText(e.target.value)}
  maxLength={MAX_LENGTH}
  helperText={\`\${text.length}/\${MAX_LENGTH} caracteres\`}
  fullWidth
/>`}
          />
        </div>
      </Section>

      {/* Exemplo: Formulário de Contato */}
      <Section
        title="Exemplo: Formulário de Contato"
        description="Textarea em um formulário completo."
      >
        <ExampleBlock>
          <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-8 max-w-2xl">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-6">Solicite um Orçamento</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-[hsl(var(--text-emphasis))] mb-2 text-sm font-medium">
                  Nome Completo
                </label>
                <input
                  type="text"
                  placeholder="Seu nome"
                  className="w-full h-12 px-4 rounded-lg border border-[hsl(var(--border-default))] bg-[hsl(var(--background-primary))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--action-primary))]"
                />
              </div>

              <div>
                <label className="block text-[hsl(var(--text-emphasis))] mb-2 text-sm font-medium">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="seu@email.com"
                  className="w-full h-12 px-4 rounded-lg border border-[hsl(var(--border-default))] bg-[hsl(var(--background-primary))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--action-primary))]"
                />
              </div>

              <DesignSystemTextarea
                label="Mensagem"
                placeholder="Descreva seu projeto de energia solar..."
                helperText="Quanto mais detalhes, melhor podemos ajudá-lo"
                rows={6}
                fullWidth
              />

              <button className="w-full h-12 bg-[hsl(var(--action-primary))] hover:bg-[hsl(var(--action-primary-hover))] text-[hsl(var(--text-on-primary))] rounded-full transition-colors font-medium">
                Enviar Solicitação
              </button>
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para uso do Textarea QUARKS."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use para textos longos ({`>`}1 linha)</li>
              <li>• Forneça label e placeholder claros</li>
              <li>• Defina altura apropriada (rows)</li>
              <li>• Use helperText para instruções</li>
              <li>• Adicione maxLength quando necessário</li>
              <li>• Mostre contador de caracteres</li>
              <li>• Use resize: vertical para melhor UX</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não use para textos curtos (use Input)</li>
              <li>• Não crie textareas muito pequenos</li>
              <li>• Não omita label em formulários</li>
              <li>• Não use resize: none sem motivo</li>
              <li>• Não esqueça validação</li>
              <li>• Não force alturas muito grandes</li>
              <li>• Não ignore estado de erro</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Textarea vs Input */}
      <Section
        title="Textarea vs Input"
        description="Quando usar cada componente."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Use Textarea quando:</h4>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Espera texto com <strong>múltiplas linhas</strong></li>
              <li>• Precisa de <strong>quebras de linha</strong></li>
              <li>• Texto longo ({`>`}100 caracteres)</li>
              <li>• Comentários e observações</li>
              <li>• Descrições detalhadas</li>
              <li>• Mensagens e feedback</li>
              <li><strong>Exemplo:</strong> Comentários, Descrições, Bio</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Use Input quando:</h4>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Espera texto de <strong>uma linha</strong></li>
              <li>• Dados estruturados</li>
              <li>• Texto curto ({`<`}100 caracteres)</li>
              <li>• Campos de formulário simples</li>
              <li>• Entrada de dados específicos</li>
              <li>• Busca e filtros</li>
              <li><strong>Exemplo:</strong> Nome, Email, CPF, CEP</li>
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
                <strong className="text-[hsl(var(--text-emphasis))]">Label associado:</strong> Use label para acessibilidade
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Placeholder descritivo:</strong> Forneça exemplo claro
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Estados visuais:</strong> Focus ring laranja, border vermelho no erro
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Mensagens de erro:</strong> Texto vermelho abaixo do campo
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Resize controlado:</strong> Vertical evita quebra de layout
              </div>
            </li>
          </ul>
        </div>
      </Section>

      {/* API Props */}
      <Section
        title="API / Props"
        description="Propriedades disponíveis para o DesignSystemTextarea."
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
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Label do campo</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">error</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Mensagem de erro</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">helperText</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Texto de ajuda</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">fullWidth</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">false</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Largura 100%</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">resize</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">vertical</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">none | vertical | horizontal | both</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">rows</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">number</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Número de linhas</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">maxLength</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">number</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Limite de caracteres</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">...props</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">TextareaHTMLAttributes</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Props HTML padrão</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
    </DocumentationBlock>
  );
}



