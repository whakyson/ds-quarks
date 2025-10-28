import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemSwitch } from '../components/DesignSystemSwitch';
import { CheckCircle2, XCircle } from 'lucide-react';

export function SwitchPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <DocumentationBlock
      title="Switch"
      technicalName="Switch"
      category="Components"
      description="Interruptor para ativar/desativar funcionalidades com efeito imediato. Switches QUARKS utilizam rounded-full, cor laranja var(--action-primary) no estado ativo e animações suaves."
    >
      {/* Anatomia */}
      <Section
        title="Anatomia"
        description="Estrutura e elementos que compõem o Switch QUARKS."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-8 shadow-sm">
          <div className="space-y-6">
            <ExampleBlock>
              <DesignSystemSwitch
                label="Modo Escuro"
                description="Ativar tema escuro na interface"
                checked={darkMode}
                onChange={setDarkMode}
              />
            </ExampleBlock>

            <div className="pt-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Border-radius:</strong> rounded-full (track e thumb)</li>
                <li>• <strong>Cor ativa:</strong> bg-[hsl(var(--action-primary))] e border-[hsl(var(--action-primary))]</li>
                <li>• <strong>Cor inativa:</strong> bg-secondary com borda neutra</li>
                <li>• <strong>Thumb:</strong> Círculo branco com shadow</li>
                <li>• <strong>Animation:</strong> Translate suave 200ms</li>
                <li>• <strong>Tamanhos:</strong> sm (w-9), md (w-11), lg (w-14)</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Estados */}
      <Section
        title="Estados"
        description="Estados visuais: off, on, disabled."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Off e On</h4>
            <ExampleBlock>
              <div className="space-y-4">
                <DesignSystemSwitch
                  label="Switch desligado (Off)"
                  checked={false}
                  onChange={() => {}}
                />
                <DesignSystemSwitch
                  label="Switch ligado (On)"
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
                <DesignSystemSwitch
                  label="Switch desabilitado (Off)"
                  checked={false}
                  disabled
                />
                <DesignSystemSwitch
                  label="Switch desabilitado (On)"
                  checked={true}
                  disabled
                />
              </div>
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { DesignSystemSwitch } from './components/DesignSystemSwitch';
import { useState } from 'react';

const [enabled, setEnabled] = useState(false);

// Off/On
<DesignSystemSwitch 
  label="Notificações" 
  checked={enabled}
  onChange={setEnabled}
/>

// Disabled
<DesignSystemSwitch 
  label="Recurso Pro" 
  checked={false}
  disabled 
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
            <DesignSystemSwitch
              label="Small switch"
              checked={true}
              onChange={() => {}}
              size="sm"
            />
            <DesignSystemSwitch
              label="Medium switch (padrão)"
              checked={true}
              onChange={() => {}}
              size="md"
            />
            <DesignSystemSwitch
              label="Large switch"
              checked={true}
              onChange={() => {}}
              size="lg"
            />
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemSwitch size="sm" label="Small" checked />
<DesignSystemSwitch size="md" label="Medium" checked />
<DesignSystemSwitch size="lg" label="Large" checked />`}
          />
        </div>
      </Section>

      {/* Com Label e Descrição */}
      <Section
        title="Label e Descrição"
        description="Switches com texto explicativo adicional."
      >
        <ExampleBlock>
          <div className="space-y-6">
            <DesignSystemSwitch
              label="Salvamento Automático"
              description="Salva automaticamente suas alterações a cada 30 segundos"
              checked={autoSave}
              onChange={setAutoSave}
            />
            <DesignSystemSwitch
              label="Notificações Push"
              description="Receba alertas importantes no seu dispositivo"
              checked={notifications}
              onChange={setNotifications}
            />
            <DesignSystemSwitch
              label="Autenticação de Dois Fatores"
              description="Adiciona uma camada extra de segurança à sua conta"
              checked={twoFactor}
              onChange={setTwoFactor}
            />
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemSwitch
  label="Salvamento Automático"
  description="Salva automaticamente suas alterações"
  checked={checked}
  onChange={setChecked}
/>`}
          />
        </div>
      </Section>

      {/* Exemplo: Configurações */}
      <Section
        title="Exemplo: Painel de Configurações"
        description="Switches em contexto de configurações do sistema."
      >
        <ExampleBlock>
          <div className="w-full max-w-2xl bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-8">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-6">Preferências do Sistema</h3>
            
            <div className="space-y-6">
              <div className="pb-6 border-b border-[hsl(var(--border-default))]">
                <h4 className="text-[hsl(var(--text-emphasis))] mb-4 text-sm">Aparência</h4>
                <DesignSystemSwitch
                  label="Modo Escuro"
                  description="Usar tema escuro em toda a interface"
                  checked={darkMode}
                  onChange={setDarkMode}
                />
              </div>

              <div className="pb-6 border-b border-[hsl(var(--border-default))]">
                <h4 className="text-[hsl(var(--text-emphasis))] mb-4 text-sm">Notificações</h4>
                <div className="space-y-4">
                  <DesignSystemSwitch
                    label="Notificações Push"
                    description="Receber notificações no navegador"
                    checked={notifications}
                    onChange={setNotifications}
                  />
                  <DesignSystemSwitch
                    label="Sons de Notificação"
                    description="Reproduzir som ao receber notificações"
                    checked={false}
                    onChange={() => {}}
                  />
                </div>
              </div>

              <div>
                <h4 className="text-[hsl(var(--text-emphasis))] mb-4 text-sm">Segurança</h4>
                <div className="space-y-4">
                  <DesignSystemSwitch
                    label="Autenticação de Dois Fatores"
                    description="Requer código adicional no login"
                    checked={twoFactor}
                    onChange={setTwoFactor}
                  />
                  <DesignSystemSwitch
                    label="Salvamento Automático"
                    description="Salvar progresso automaticamente"
                    checked={autoSave}
                    onChange={setAutoSave}
                  />
                </div>
              </div>
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Exemplo: Cards de Feature */}
      <Section
        title="Exemplo: Cards de Funcionalidades"
        description="Switches para ativar/desativar recursos premium."
      >
        <ExampleBlock>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h4 className="text-[hsl(var(--text-emphasis))] mb-1">Monitoramento em Tempo Real</h4>
                  <p className="text-sm text-[hsl(var(--text-label))]">
                    Acompanhe a geração de energia ao vivo
                  </p>
                </div>
                <DesignSystemSwitch
                  checked={true}
                  onChange={() => {}}
                  size="sm"
                />
              </div>
              <div className="text-xs text-[hsl(var(--text-muted))]">
                Incluído no plano Premium
              </div>
            </div>

            <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h4 className="text-[hsl(var(--text-emphasis))] mb-1">Relatórios Mensais</h4>
                  <p className="text-sm text-[hsl(var(--text-label))]">
                    Receba análises detalhadas por email
                  </p>
                </div>
                <DesignSystemSwitch
                  checked={false}
                  onChange={() => {}}
                  size="sm"
                />
              </div>
              <div className="text-xs text-[hsl(var(--text-muted))]">
                Disponível para todos os planos
              </div>
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para uso do Switch QUARKS."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use para ações com efeito imediato</li>
              <li>• Adicione labels claros (estado atual óbvio)</li>
              <li>• Use em configurações on/off</li>
              <li>• Agrupe switches relacionados</li>
              <li>• Use description para explicar o impacto</li>
              <li>• Mantenha rounded-full consistente</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não use em formulários (use Checkbox)</li>
              <li>• Não omita labels (sempre use)</li>
              <li>• Não use para seleção múltipla</li>
              <li>• Não altere border-radius (mantenha rounded-full)</li>
              <li>• Não use para ações que precisam confirmação</li>
              <li>• Não confunda usuário com estados ambíguos</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Switch vs Checkbox */}
      <Section
        title="Switch vs Checkbox"
        description="Diferenças fundamentais de uso."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Use Switch quando:</h4>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• A ação tem <strong>efeito imediato</strong></li>
              <li>• É uma <strong>configuração do sistema</strong></li>
              <li>• O estado é <strong>on/off, sim/não</strong></li>
              <li>• Não precisa de <strong>confirmação</strong></li>
              <li><strong>Exemplos:</strong> Modo escuro, Notificações, Wi-Fi</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Use Checkbox quando:</h4>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Faz parte de um <strong>formulário</strong></li>
              <li>• Permite <strong>seleção múltipla</strong></li>
              <li>• Precisa de <strong>confirmação posterior</strong></li>
              <li>• É uma <strong>escolha do usuário</strong> (não configuração)</li>
              <li><strong>Exemplos:</strong> Aceitar termos, Filtros, Preferências</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* API Props */}
      <Section
        title="API / Props"
        description="Propriedades disponíveis para o DesignSystemSwitch."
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
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Label do switch</td>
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
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Estado ativo/inativo</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">disabled</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">false</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Desabilita o switch</td>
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


