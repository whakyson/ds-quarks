import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock, VariantGrid, VariantItem } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemCheckbox } from '../components/DesignSystemCheckbox';
import { CheckCircle2, XCircle } from 'lucide-react';

export function CheckboxPage() {
  const [checked1, setChecked1] = useState(false);
  const [checked2, setChecked2] = useState(true);
  const [checked3, setChecked3] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [newsletter, setNewsletter] = useState(true);
  const [notifications, setNotifications] = useState(false);

  return (
    <DocumentationBlock
      title="Checkbox"
      technicalName="Checkbox"
      category="Components"
      description="Controle de seleção binária para formulários. Checkboxes QUARKS utilizam rounded-md, cor laranja var(--action-primary) quando marcado e animações suaves."
    >
      {/* Anatomia */}
      <Section
        title="Anatomia"
        description="Estrutura e elementos que compõem o Checkbox QUARKS."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-8 shadow-sm">
          <div className="space-y-6">
            <ExampleBlock>
              <DesignSystemCheckbox
                label="Aceito os termos e condições"
                description="Li e concordo com os termos de uso"
                checked={checked1}
                onChange={setChecked1}
              />
            </ExampleBlock>

            <div className="pt-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Border-radius:</strong> rounded-md (não rounded-full)</li>
                <li>• <strong>Cor checked:</strong> bg-[hsl(var(--action-primary))] com borda var(--action-primary)</li>
                <li>• <strong>Ícone:</strong> Check branco (lucide-react)</li>
                <li>• <strong>Tamanhos:</strong> sm (w-4 h-4), md (w-5 h-5), lg (w-6 h-6)</li>
                <li>• <strong>Focus ring:</strong> ring-2 ring-[hsl(var(--action-primary))]</li>
                <li>• <strong>Hover:</strong> Borda muda para laranja</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Estados */}
      <Section
        title="Estados"
        description="Estados visuais: unchecked, checked, disabled."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Unchecked e Checked</h4>
            <ExampleBlock>
              <div className="space-y-4">
                <DesignSystemCheckbox
                  label="Checkbox desmarcado"
                  checked={false}
                  onChange={() => {}}
                />
                <DesignSystemCheckbox
                  label="Checkbox marcado"
                  checked={true}
                  onChange={() => {}}
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Disabled</h4>
            <ExampleBlock>
              <div className="space-y-4">
                <DesignSystemCheckbox
                  label="Checkbox desabilitado (desmarcado)"
                  checked={false}
                  disabled
                />
                <DesignSystemCheckbox
                  label="Checkbox desabilitado (marcado)"
                  checked={true}
                  disabled
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Com Erro</h4>
            <ExampleBlock>
              <DesignSystemCheckbox
                label="Aceitar termos obrigatórios"
                error="Você precisa aceitar os termos para continuar"
                checked={false}
                onChange={() => {}}
              />
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { DesignSystemCheckbox } from './components/DesignSystemCheckbox';
import { useState } from 'react';

const [checked, setChecked] = useState(false);

// Unchecked
<DesignSystemCheckbox 
  label="Aceitar termos" 
  checked={checked}
  onChange={setChecked}
/>

// Disabled
<DesignSystemCheckbox 
  label="Desabilitado" 
  checked={true}
  disabled 
/>

// Com erro
<DesignSystemCheckbox 
  label="Obrigatório" 
  error="Campo obrigatório"
  checked={false}
/>`}
          />
        </div>
      </Section>

      {/* Tamanhos */}
      <Section
        title="Tamanhos"
        description="Três tamanhos para diferentes contextos."
      >
        <ExampleBlock>
          <div className="space-y-4">
            <DesignSystemCheckbox
              label="Small checkbox"
              checked={true}
              onChange={() => {}}
              size="sm"
            />
            <DesignSystemCheckbox
              label="Medium checkbox (padrão)"
              checked={true}
              onChange={() => {}}
              size="md"
            />
            <DesignSystemCheckbox
              label="Large checkbox"
              checked={true}
              onChange={() => {}}
              size="lg"
            />
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemCheckbox size="sm" label="Small" checked />
<DesignSystemCheckbox size="md" label="Medium" checked />
<DesignSystemCheckbox size="lg" label="Large" checked />`}
          />
        </div>
      </Section>

      {/* Com Label e Descrição */}
      <Section
        title="Label e Descrição"
        description="Checkboxes com texto explicativo adicional."
      >
        <ExampleBlock>
          <div className="space-y-6">
            <DesignSystemCheckbox
              label="Receber Newsletter"
              description="Enviaremos atualizações sobre novos produtos e ofertas especiais"
              checked={newsletter}
              onChange={setNewsletter}
            />
            <DesignSystemCheckbox
              label="Notificações por Email"
              description="Seja notificado sobre mudanças importantes na sua conta"
              checked={notifications}
              onChange={setNotifications}
            />
            <DesignSystemCheckbox
              label="Aceitar Termos de Uso"
              description="Li e concordo com os termos de serviço e política de privacidade"
              checked={acceptTerms}
              onChange={setAcceptTerms}
            />
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemCheckbox
  label="Receber Newsletter"
  description="Enviaremos atualizações sobre novos produtos"
  checked={checked}
  onChange={setChecked}
/>`}
          />
        </div>
      </Section>

      {/* Exemplo: Formulário */}
      <Section
        title="Exemplo: Formulário de Cadastro"
        description="Checkboxes em contexto de formulário."
      >
        <ExampleBlock>
          <div className="w-full max-w-2xl bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-8">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-6">Preferências de Comunicação</h3>
            
            <div className="space-y-6">
              <DesignSystemCheckbox
                label="Email Marketing"
                description="Receba ofertas exclusivas e novidades por email"
                checked={checked1}
                onChange={setChecked1}
              />

              <DesignSystemCheckbox
                label="SMS"
                description="Alertas e notificações importantes via SMS"
                checked={checked2}
                onChange={setChecked2}
              />

              <DesignSystemCheckbox
                label="WhatsApp"
                description="Suporte e atualizações pelo WhatsApp"
                checked={checked3}
                onChange={setChecked3}
              />

              <div className="pt-4 border-t border-[hsl(var(--border-default))]">
                <DesignSystemCheckbox
                  label="Li e aceito os Termos de Uso *"
                  description="Obrigatório para prosseguir com o cadastro"
                  checked={acceptTerms}
                  onChange={setAcceptTerms}
                  error={!acceptTerms ? "É necessário aceitar os termos" : undefined}
                />
              </div>
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Exemplo: Lista de Seleção */}
      <Section
        title="Exemplo: Lista de Seleção Múltipla"
        description="Checkboxes para seleção de múltiplos itens."
      >
        <ExampleBlock>
          <div className="w-full max-w-md bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-6">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Selecione os serviços</h4>
            
            <div className="space-y-3">
              <div className="p-3 rounded-lg hover:bg-[hsl(var(--background-secondary))] transition-colors">
                <DesignSystemCheckbox
                  label="Instalação Residencial"
                  description="R$ 2.500"
                  checked={true}
                  onChange={() => {}}
                  size="sm"
                />
              </div>

              <div className="p-3 rounded-lg hover:bg-[hsl(var(--background-secondary))] transition-colors">
                <DesignSystemCheckbox
                  label="Monitoramento 24/7"
                  description="R$ 99/mês"
                  checked={false}
                  onChange={() => {}}
                  size="sm"
                />
              </div>

              <div className="p-3 rounded-lg hover:bg-[hsl(var(--background-secondary))] transition-colors">
                <DesignSystemCheckbox
                  label="Manutenção Preventiva"
                  description="R$ 150/ano"
                  checked={true}
                  onChange={() => {}}
                  size="sm"
                />
              </div>
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para uso do Checkbox QUARKS."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use para seleções independentes (não mutuamente exclusivas)</li>
              <li>• Adicione labels claros e descritivos</li>
              <li>• Use description para contexto adicional</li>
              <li>• Marque campos obrigatórios com asterisco (*)</li>
              <li>• Agrupe checkboxes relacionados</li>
              <li>• Mantenha área clicável grande (label + checkbox)</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não use para opções mutuamente exclusivas (use Radio)</li>
              <li>• Não omita labels (sempre use)</li>
              <li>• Não use checkbox sozinho sem contexto</li>
              <li>• Não altere o border-radius (mantenha rounded-md)</li>
              <li>• Não use para ações imediatas (use Switch)</li>
              <li>• Não sobrecarregue com muitos checkboxes (agrupe)</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Checkbox vs Radio vs Switch */}
      <Section
        title="Checkbox vs Radio vs Switch"
        description="Quando usar cada componente."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Checkbox</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Seleções independentes e múltiplas
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>• Preferências de email</li>
              <li>• Filtros de busca</li>
              <li>• Aceitar termos</li>
              <li>• Seleção de recursos</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Radio</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Seleção única entre opções
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>• Métodos de pagamento</li>
              <li>• Planos de assinatura</li>
              <li>• Gênero / Sexo</li>
              <li>• Opções exclusivas</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Switch</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Ação on/off com efeito imediato
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>• Ativar/Desativar funcionalidades</li>
              <li>• Modo escuro</li>
              <li>• Notificações push</li>
              <li>• Configurações de sistema</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* API Props */}
      <Section
        title="API / Props"
        description="Propriedades disponíveis para o DesignSystemCheckbox."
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
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Label do checkbox</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">description</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Texto explicativo</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">checked</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">false</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Estado marcado</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">disabled</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">false</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Desabilita o checkbox</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">error</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Mensagem de erro</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">onChange</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">function</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Callback (checked)</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">size</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">md</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">sm | md | lg</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
    </DocumentationBlock>
  );
}


