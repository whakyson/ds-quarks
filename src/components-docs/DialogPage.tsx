import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemDialog, DialogActions } from '../components/DesignSystemDialog';
import { DesignSystemButton } from '../components/DesignSystemButton';
import { DesignSystemInput } from '../components/DesignSystemInput';
import { Trash2, AlertTriangle, Info, Sparkles, Zap, CheckCircle2, XCircle } from 'lucide-react';

export function DialogPage() {
  const [simpleOpen, setSimpleOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [noFooterOpen, setNoFooterOpen] = useState(false);

  return (
    <DocumentationBlock
      title="Dialog"
      technicalName="Dialog / Modal"
      category="Components"
      description="Janelas modais para interações críticas e formulários. Dialogs QUARKS utilizam rounded-lg, backdrop blur e animações suaves."
    >
      {/* Anatomia */}
      <Section
        title="Anatomia"
        description="Estrutura e elementos que compõem o Dialog QUARKS."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-8 shadow-sm">
          <div className="space-y-6">
            <ExampleBlock>
              <DesignSystemButton onClick={() => setSimpleOpen(true)}>
                Abrir Dialog
              </DesignSystemButton>

              <DesignSystemDialog
                open={simpleOpen}
                onClose={() => setSimpleOpen(false)}
                title="Título do Dialog"
                description="Descrição opcional que fornece contexto adicional sobre o conteúdo ou ação."
                footer={
                  <DialogActions
                    onCancel={() => setSimpleOpen(false)}
                    onConfirm={() => setSimpleOpen(false)}
                    cancelLabel="Cancelar"
                    confirmLabel="Confirmar"
                  />
                }
              >
                <p className="text-[hsl(var(--text-label))]">
                  Este é o conteúdo principal do dialog. Pode incluir texto, formulários, imagens, etc.
                </p>
              </DesignSystemDialog>
            </ExampleBlock>

            <div className="pt-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Border-radius:</strong> rounded-md (4px)</li>
                <li>• <strong>Backdrop:</strong> bg-black/50 com backdrop-blur</li>
                <li>• <strong>Shadow:</strong> shadow-2xl para elevação máxima</li>
                <li>• <strong>Animação:</strong> zoom-in-95 + slide-in-from-bottom</li>
                <li>• <strong>Botão fechar:</strong> X no canto superior direito</li>
                <li>• <strong>ESC key:</strong> Fecha o dialog ao pressionar ESC</li>
                <li>• <strong>Click fora:</strong> Fecha ao clicar no backdrop</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Tamanhos */}
      <Section
        title="Tamanhos"
        description="Quatro tamanhos disponíveis: sm, md, lg, xl."
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <DesignSystemButton size="sm" onClick={() => {}}>
            Small (sm)
          </DesignSystemButton>
          <DesignSystemButton size="sm" onClick={() => {}}>
            Medium (md)
          </DesignSystemButton>
          <DesignSystemButton size="sm" onClick={() => {}}>
            Large (lg)
          </DesignSystemButton>
          <DesignSystemButton size="sm" onClick={() => {}}>
            Extra Large (xl)
          </DesignSystemButton>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemDialog size="sm" /> // max-w-sm (384px)
<DesignSystemDialog size="md" /> // max-w-md (448px) - padrão
<DesignSystemDialog size="lg" /> // max-w-lg (512px)
<DesignSystemDialog size="xl" /> // max-w-xl (576px)`}
          />
        </div>
      </Section>

      {/* Com Formulário */}
      <Section
        title="Dialog com Formulário"
        description="Dialogs são ideais para formulários e entrada de dados."
      >
        <ExampleBlock>
          <DesignSystemButton onClick={() => setFormOpen(true)}>
            Novo Projeto
          </DesignSystemButton>

          <DesignSystemDialog
            open={formOpen}
            onClose={() => setFormOpen(false)}
            title="Criar Novo Projeto"
            description="Preencha as informações abaixo para criar um novo projeto solar."
            size="lg"
            footer={
              <DialogActions
                onCancel={() => setFormOpen(false)}
                onConfirm={() => {
                  // Lógica de submit
                  setFormOpen(false);
                }}
                cancelLabel="Cancelar"
                confirmLabel="Criar Projeto"
              />
            }
          >
            <div className="space-y-4">
              <DesignSystemInput
                label="Nome do Projeto"
                placeholder="Ex: Residencial São Paulo"
                fullWidth
              />
              <DesignSystemInput
                label="Cliente"
                placeholder="Nome do cliente"
                fullWidth
              />
              <DesignSystemInput
                label="Potência (kWp)"
                type="number"
                placeholder="10"
                fullWidth
              />
              <div>
                <label className="block text-[hsl(var(--text-emphasis))] mb-2 text-sm">
                  Descrição
                </label>
                <textarea
                  className="w-full p-3 rounded-lg border border-[hsl(var(--border-default))] bg-[hsl(var(--background-primary))] text-[hsl(var(--text-emphasis))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--action-primary))] transition-all resize-none"
                  rows={4}
                  placeholder="Detalhes do projeto..."
                />
              </div>
            </div>
          </DesignSystemDialog>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`const [open, setOpen] = useState(false);

<DesignSystemDialog
  open={open}
  onClose={() => setOpen(false)}
  title="Criar Projeto"
  size="lg"
  footer={
    <DialogActions
      onCancel={() => setOpen(false)}
      onConfirm={handleSubmit}
    />
  }
>
  <form>
    <DesignSystemInput label="Nome" />
    {/* Outros campos */}
  </form>
</DesignSystemDialog>`}
          />
        </div>
      </Section>

      {/* Dialog de Confirmação Destrutiva */}
      <Section
        title="Dialog de Confirmação (Destrutivo)"
        description="Para ações críticas como deletar ou remover."
      >
        <ExampleBlock>
          <DesignSystemButton variant="danger" onClick={() => setDeleteOpen(true)}>
            Deletar Projeto
          </DesignSystemButton>

          <DesignSystemDialog
            open={deleteOpen}
            onClose={() => setDeleteOpen(false)}
            title="Deletar Projeto?"
            description="Esta ação não pode ser desfeita. O projeto será permanentemente removido."
            size="sm"
            footer={
              <DialogActions
                onCancel={() => setDeleteOpen(false)}
                onConfirm={() => {
                  // Lógica de delete
                  setDeleteOpen(false);
                }}
                cancelLabel="Cancelar"
                confirmLabel="Sim, Deletar"
                confirmVariant="danger"
              />
            }
          >
            <div className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-red-900 dark:text-red-100">
                <strong className="block mb-1">Atenção!</strong>
                Todos os dados relacionados a este projeto serão perdidos, incluindo relatórios e configurações.
              </div>
            </div>
          </DesignSystemDialog>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemDialog
  title="Deletar Projeto?"
  description="Esta ação não pode ser desfeita."
  footer={
    <DialogActions
      onCancel={handleCancel}
      onConfirm={handleDelete}
      confirmVariant="danger"
      confirmLabel="Sim, Deletar"
    />
  }
>
  {/* Conteúdo de aviso */}
</DesignSystemDialog>`}
          />
        </div>
      </Section>

      {/* Dialog Informativo */}
      <Section
        title="Dialog Informativo"
        description="Para exibir informações sem ações críticas."
      >
        <ExampleBlock>
          <DesignSystemButton variant="outline" onClick={() => setInfoOpen(true)}>
            Ver Detalhes
          </DesignSystemButton>

          <DesignSystemDialog
            open={infoOpen}
            onClose={() => setInfoOpen(false)}
            title="Sobre Energia Solar"
            size="md"
            footer={
              <DialogActions
                onConfirm={() => setInfoOpen(false)}
                confirmLabel="Entendi"
              />
            }
          >
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-[hsl(var(--action-primary))] flex-shrink-0 mt-1" />
                <div className="text-[hsl(var(--text-label))]">
                  <p className="mb-3">
                    A energia solar fotovoltaica é uma fonte limpa e renovável que converte luz solar 
                    diretamente em eletricidade.
                  </p>
                  <p>
                    Com um sistema QUARKS, você pode economizar até 95% na conta de luz e contribuir 
                    para um futuro mais sustentável.
                  </p>
                </div>
              </div>
            </div>
          </DesignSystemDialog>
        </ExampleBlock>
      </Section>

      {/* Sem Footer */}
      <Section
        title="Dialog sem Footer"
        description="Quando não precisa de ações no rodapé."
      >
        <ExampleBlock>
          <DesignSystemButton variant="outline" onClick={() => setNoFooterOpen(true)}>
            Abrir sem Footer
          </DesignSystemButton>

          <DesignSystemDialog
            open={noFooterOpen}
            onClose={() => setNoFooterOpen(false)}
            title="Novidades"
            description="Confira as últimas atualizações do sistema QUARKS"
          >
            <div className="space-y-4 text-[hsl(var(--text-label))]">
              <div className="p-4 bg-[hsl(var(--background-secondary))] rounded-lg">
                <h4 className="text-[hsl(var(--text-emphasis))] mb-2 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[hsl(var(--action-primary))]" />
                  Nova Dashboard
                </h4>
                <p className="text-sm">
                  Interface redesenhada com gráficos mais intuitivos e informações em tempo real.
                </p>
              </div>
              <div className="p-4 bg-[hsl(var(--background-secondary))] rounded-lg">
                <h4 className="text-[hsl(var(--text-emphasis))] mb-2 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-[hsl(var(--action-primary))]" />
                  Performance
                </h4>
                <p className="text-sm">
                  Sistema 50% mais rápido com otimizações no carregamento de dados.
                </p>
              </div>
            </div>
          </DesignSystemDialog>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemDialog
  open={open}
  onClose={() => setOpen(false)}
  title="Título"
  // Sem prop footer
>
  {/* Conteúdo */}
</DesignSystemDialog>`}
          />
        </div>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para uso de Dialogs QUARKS."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use para ações críticas e importantes</li>
              <li>• Forneça título e descrição claros</li>
              <li>• Use tamanho apropriado ao conteúdo</li>
              <li>• Permita fechar com ESC e click fora</li>
              <li>• Use variant="danger" para ações destrutivas</li>
              <li>• Mantenha conteúdo conciso</li>
              <li>• Adicione loading state em ações assíncronas</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não use para informações triviais (use Toast)</li>
              <li>• Não abra múltiplos dialogs simultaneamente</li>
              <li>• Não omita título em dialogs importantes</li>
              <li>• Não crie dialogs muito grandes (use página)</li>
              <li>• Não force usuário a ficar preso (sempre permita fechar)</li>
              <li>• Não use para navegação</li>
              <li>• Não sobrecarregue com muito conteúdo</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Dialog vs Alert vs Toast */}
      <Section
        title="Dialog vs Alert vs Toast"
        description="Quando usar cada componente de feedback."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Dialog</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Interrupção modal para ação do usuário
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>✓ Confirmações críticas</li>
              <li>✓ Formulários complexos</li>
              <li>✓ Ações destrutivas (delete)</li>
              <li>✓ Precisa de resposta do usuário</li>
              <li>✓ Múltiplas opções de ação</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Alert</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Notificação inline dentro do fluxo
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>✓ Avisos importantes</li>
              <li>✓ Erros de validação</li>
              <li>✓ Informações contextuais</li>
              <li>✓ Parte do conteúdo da página</li>
              <li>✓ Persistente até ser fechado</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Toast</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Notificação temporária não-intrusiva
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>✓ Confirmação de ações</li>
              <li>✓ Sucesso de operações</li>
              <li>✓ Erros não-críticos</li>
              <li>✓ Desaparece automaticamente</li>
              <li>✓ Não bloqueia interação</li>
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
                <strong className="text-[hsl(var(--text-emphasis))]">Focus trap:</strong> Foco permanece dentro do dialog
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">ESC key:</strong> Fecha ao pressionar Escape
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Click outside:</strong> Fecha ao clicar no backdrop
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Body scroll lock:</strong> Previne scroll do body
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Animações suaves:</strong> Entrada e saída animadas
              </div>
            </li>
          </ul>
        </div>
      </Section>

      {/* API Props */}
      <Section
        title="API / Props"
        description="Propriedades disponíveis para o DesignSystemDialog."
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
                <td className="px-6 py-4"><code className="text-xs">open</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Controla visibilidade</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">onClose</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">function</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Callback ao fechar</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">title</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Título do dialog</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">description</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Descrição opcional</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">children</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">ReactNode</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Conteúdo principal</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">footer</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">ReactNode</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Ações do rodapé</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">size</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">md</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">sm | md | lg | xl</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">showCloseButton</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">true</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Exibe botão X</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <h4 className="text-[hsl(var(--text-emphasis))] mb-3">DialogActions Props</h4>
          <CodeSnippet
            language="tsx"
            code={`<DialogActions
  onCancel={() => {}}
  onConfirm={() => {}}
  cancelLabel="Cancelar"
  confirmLabel="Confirmar"
  confirmVariant="primary" // ou "danger"
  isLoading={false}
/>`}
          />
        </div>
      </Section>
    </DocumentationBlock>
  );
}


