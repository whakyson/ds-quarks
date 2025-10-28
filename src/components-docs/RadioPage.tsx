import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemRadio } from '../components/DesignSystemRadio';
import { CheckCircle2, XCircle } from 'lucide-react';

export function RadioPage() {
  const [plan, setPlan] = useState('basic');
  const [payment, setPayment] = useState('credit');
  const [size, setSize] = useState('md');
  const [orientation, setOrientation] = useState('vertical');

  const planOptions = [
    { value: 'basic', label: 'Básico', description: 'Até 5kWp - Ideal para residências' },
    { value: 'pro', label: 'Profissional', description: 'Até 15kWp - Ideal para empresas' },
    { value: 'enterprise', label: 'Empresarial', description: 'Acima de 15kWp - Soluções customizadas' },
  ];

  const paymentOptions = [
    { value: 'credit', label: 'Cartão de Crédito', description: 'Parcelamento em até 12x' },
    { value: 'debit', label: 'Cartão de Débito', description: 'Pagamento à vista' },
    { value: 'pix', label: 'PIX', description: '5% de desconto' },
    { value: 'boleto', label: 'Boleto Bancário', description: 'Vencimento em 7 dias' },
  ];

  return (
    <DocumentationBlock
      title="Radio Button"
      technicalName="Radio"
      category="Components"
      description="Seleção única entre múltiplas opções mutuamente exclusivas. Radio Buttons QUARKS utilizam rounded-full, cor laranja var(--action-primary) quando selecionado."
    >
      {/* Anatomia */}
      <Section
        title="Anatomia"
        description="Estrutura e elementos que compõem o Radio QUARKS."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-8 shadow-sm">
          <div className="space-y-6">
            <ExampleBlock>
              <DesignSystemRadio
                options={planOptions}
                value={plan}
                onChange={setPlan}
                label="Escolha seu plano"
              />
            </ExampleBlock>

            <div className="pt-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Border-radius:</strong> rounded-full (círculo perfeito)</li>
                <li>• <strong>Cor selecionado:</strong> Borda var(--action-primary) com círculo interno laranja</li>
                <li>• <strong>Tamanhos:</strong> sm (w-4 h-4), md (w-5 h-5), lg (w-6 h-6)</li>
                <li>• <strong>Focus ring:</strong> ring-2 ring-[hsl(var(--action-primary))]</li>
                <li>• <strong>Orientação:</strong> vertical (padrão) ou horizontal</li>
                <li>• <strong>Grupos:</strong> Apenas uma opção por grupo</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Estados */}
      <Section
        title="Estados"
        description="Estados visuais: unselected, selected, disabled."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Unselected e Selected</h4>
            <ExampleBlock>
              <DesignSystemRadio
                options={[
                  { value: '1', label: 'Opção desmarcada' },
                  { value: '2', label: 'Opção marcada' },
                ]}
                value="2"
                onChange={() => {}}
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Com Opções Desabilitadas</h4>
            <ExampleBlock>
              <DesignSystemRadio
                options={[
                  { value: '1', label: 'Opção normal' },
                  { value: '2', label: 'Opção desabilitada', disabled: true },
                  { value: '3', label: 'Opção marcada' },
                ]}
                value="3"
                onChange={() => {}}
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Grupo Todo Desabilitado</h4>
            <ExampleBlock>
              <DesignSystemRadio
                options={[
                  { value: '1', label: 'Opção 1' },
                  { value: '2', label: 'Opção 2' },
                ]}
                value="1"
                disabled
                onChange={() => {}}
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Com Erro</h4>
            <ExampleBlock>
              <DesignSystemRadio
                label="Selecione um método de pagamento *"
                options={paymentOptions}
                error="Você precisa selecionar um método de pagamento"
                onChange={() => {}}
              />
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { DesignSystemRadio } from './components/DesignSystemRadio';
import { useState } from 'react';

const [value, setValue] = useState('option1');

<DesignSystemRadio
  options={[
    { value: 'option1', label: 'Opção 1' },
    { value: 'option2', label: 'Opção 2', disabled: true },
  ]}
  value={value}
  onChange={setValue}
/>`}
          />
        </div>
      </Section>

      {/* Tamanhos */}
      <Section
        title="Tamanhos"
        description="Três tamanhos para diferentes contextos."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3 text-sm">Small</h4>
            <ExampleBlock>
              <DesignSystemRadio
                options={[
                  { value: '1', label: 'Opção 1' },
                  { value: '2', label: 'Opção 2' },
                ]}
                value="1"
                size="sm"
                onChange={() => {}}
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3 text-sm">Medium (padrão)</h4>
            <ExampleBlock>
              <DesignSystemRadio
                options={[
                  { value: '1', label: 'Opção 1' },
                  { value: '2', label: 'Opção 2' },
                ]}
                value="1"
                size="md"
                onChange={() => {}}
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3 text-sm">Large</h4>
            <ExampleBlock>
              <DesignSystemRadio
                options={[
                  { value: '1', label: 'Opção 1' },
                  { value: '2', label: 'Opção 2' },
                ]}
                value="1"
                size="lg"
                onChange={() => {}}
              />
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemRadio size="sm" options={...} />
<DesignSystemRadio size="md" options={...} />
<DesignSystemRadio size="lg" options={...} />`}
          />
        </div>
      </Section>

      {/* Orientação */}
      <Section
        title="Orientação"
        description="Vertical (padrão) ou horizontal."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Vertical (Padrão)</h4>
            <ExampleBlock>
              <DesignSystemRadio
                label="Escolha o tamanho"
                options={[
                  { value: 'small', label: 'Pequeno' },
                  { value: 'medium', label: 'Médio' },
                  { value: 'large', label: 'Grande' },
                ]}
                value="medium"
                orientation="vertical"
                onChange={() => {}}
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Horizontal</h4>
            <ExampleBlock>
              <DesignSystemRadio
                label="Escolha o tamanho"
                options={[
                  { value: 'small', label: 'Pequeno' },
                  { value: 'medium', label: 'Médio' },
                  { value: 'large', label: 'Grande' },
                ]}
                value="medium"
                orientation="horizontal"
                onChange={() => {}}
              />
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`// Vertical (padrão)
<DesignSystemRadio orientation="vertical" options={...} />

// Horizontal
<DesignSystemRadio orientation="horizontal" options={...} />`}
          />
        </div>
      </Section>

      {/* Com Descrições */}
      <Section
        title="Opções com Descrição"
        description="Radio buttons com texto explicativo adicional."
      >
        <ExampleBlock>
          <DesignSystemRadio
            label="Selecione seu plano"
            options={planOptions}
            value={plan}
            onChange={setPlan}
          />
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`const options = [
  { 
    value: 'basic', 
    label: 'Básico', 
    description: 'Até 5kWp - Ideal para residências' 
  },
  { 
    value: 'pro', 
    label: 'Profissional', 
    description: 'Até 15kWp - Ideal para empresas' 
  },
];

<DesignSystemRadio
  options={options}
  value={value}
  onChange={setValue}
/>`}
          />
        </div>
      </Section>

      {/* Exemplo: Formulário de Pagamento */}
      <Section
        title="Exemplo: Seleção de Método de Pagamento"
        description="Radio buttons em contexto de checkout."
      >
        <ExampleBlock>
          <div className="w-full max-w-2xl bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-8">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-6">Finalizar Compra</h3>
            
            <DesignSystemRadio
              label="Método de Pagamento *"
              options={paymentOptions}
              value={payment}
              onChange={setPayment}
            />

            <div className="mt-8 p-4 bg-[hsl(var(--background-secondary))] rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-[hsl(var(--text-label))] text-sm">Valor total:</span>
                <span className="text-[hsl(var(--text-emphasis))]">
                  R$ {payment === 'pix' ? '9.025,00' : '9.500,00'}
                </span>
              </div>
              {payment === 'pix' && (
                <div className="mt-2 text-xs text-[hsl(var(--action-primary))]">
                  ✓ Desconto de 5% aplicado
                </div>
              )}
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Exemplo: Cards de Seleção */}
      <Section
        title="Exemplo: Cards Customizados"
        description="Radio buttons integrados em cards visuais."
      >
        <ExampleBlock>
          <div className="space-y-4">
            {planOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setPlan(option.value)}
                className={`
                  w-full p-6 rounded-lg border-2 transition-all text-left
                  ${plan === option.value 
                    ? 'border-[hsl(var(--action-primary))] bg-[hsl(var(--action-primary))]/5' 
                    : 'border-[hsl(var(--border-default))] hover:border-[hsl(var(--action-primary))]/50'
                  }
                `}
              >
                <div className="flex items-start gap-4">
                  <div className={`
                    w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5
                    ${plan === option.value ? 'border-[hsl(var(--action-primary))]' : 'border-[hsl(var(--border-default))]'}
                  `}>
                    {plan === option.value && (
                      <div className="w-2.5 h-2.5 bg-[hsl(var(--action-primary))] rounded-full" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[hsl(var(--text-emphasis))]">{option.label}</h4>
                    <p className="text-sm text-[hsl(var(--text-label))] mt-1">
                      {option.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </ExampleBlock>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para uso do Radio QUARKS."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use para opções mutuamente exclusivas</li>
              <li>• Agrupe opções relacionadas</li>
              <li>• Adicione descriptions para contexto</li>
              <li>• Use labels claros e concisos</li>
              <li>• Limite a 5-7 opções (se mais, use Select)</li>
              <li>• Mantenha rounded-full consistente</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não use para seleção múltipla (use Checkbox)</li>
              <li>• Não omita labels do grupo</li>
              <li>• Não use apenas um radio button</li>
              <li>• Não altere border-radius (mantenha rounded-full)</li>
              <li>• Não misture com checkboxes no mesmo grupo</li>
              <li>• Não crie listas muito longas ({'>'}7 opções)</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Radio vs Checkbox vs Select */}
      <Section
        title="Radio vs Checkbox vs Select"
        description="Quando usar cada componente de seleção."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Radio</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Seleção única, 2-7 opções visíveis
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>• Planos de assinatura</li>
              <li>• Métodos de pagamento</li>
              <li>• Tamanhos (P/M/G)</li>
              <li>• Preferências simples</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Checkbox</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Seleção múltipla e independente
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>• Filtros de busca</li>
              <li>• Preferências múltiplas</li>
              <li>• Aceitar termos</li>
              <li>• Recursos adicionais</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Select</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Seleção única, muitas opções
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>• Países</li>
              <li>• Estados/Cidades</li>
              <li>• Categorias ({'>'}7)</li>
              <li>• Listas extensas</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* API Props */}
      <Section
        title="API / Props"
        description="Propriedades disponíveis para o DesignSystemRadio."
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
                <td className="px-6 py-4"><code className="text-xs">options</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">array</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Array de opções (obrigatório)
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">value</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Valor selecionado
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">onChange</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">function</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Callback (value)
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">label</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Label do grupo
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
                <td className="px-6 py-4"><code className="text-xs">disabled</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">false</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  Desabilita todas
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">size</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">md</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  sm | md | lg
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">orientation</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">vertical</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">
                  vertical | horizontal
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <h4 className="text-[hsl(var(--text-emphasis))] mb-3">RadioOption Interface</h4>
          <CodeSnippet
            language="tsx"
            code={`interface RadioOption {
  value: string;          // Valor único
  label: string;          // Label da opção
  description?: string;   // Texto explicativo (opcional)
  disabled?: boolean;     // Desabilitar esta opção (opcional)
}`}
          />
        </div>
      </Section>
    </DocumentationBlock>
  );
}


