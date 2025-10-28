import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemButton } from '../components/DesignSystemButton';
import { toast } from '../components/DesignSystemToast';
import { Toaster } from '../components/ui/sonner';
import { CheckCircle2, XCircle } from 'lucide-react';

export function ToastPage() {
  const simulateAsyncOperation = () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ data: "Dados salvos!" }), 2000);
    });
  };

  return (
    <>
      <Toaster />
      
      <DocumentationBlock
        title="Toast"
        technicalName="Toast / Notification"
        category="Components"
        description="Notificações temporárias não-intrusivas para feedback de ações. Toasts QUARKS utilizam Sonner com rounded-lg e cores semânticas."
      >
        {/* Anatomia */}
        <Section
          title="Anatomia"
          description="Estrutura e comportamento dos Toasts QUARKS."
        >
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-8 shadow-sm">
            <div className="space-y-6">
              <ExampleBlock>
                <DesignSystemButton
                  onClick={() =>
                    toast.success("Operação realizada!", {
                      description: "Suas alterações foram salvas com sucesso.",
                    })
                  }
                >
                  Mostrar Toast
                </DesignSystemButton>
              </ExampleBlock>

              <div className="pt-4">
                <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
                <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                  <li>• <strong>Posição:</strong> Canto superior direito (padrão)</li>
                  <li>• <strong>Border-radius:</strong> rounded-md (4px)</li>
                  <li>• <strong>Duração:</strong> 4 segundos (configurável)</li>
                  <li>• <strong>Border left:</strong> 4px com cor da variante</li>
                  <li>• <strong>Animação:</strong> Slide-in suave</li>
                  <li>• <strong>Auto-dismiss:</strong> Desaparece automaticamente</li>
                  <li>• <strong>Stack:</strong> Múltiplos toasts empilham</li>
                </ul>
              </div>
            </div>
          </div>
        </Section>

        {/* Variantes */}
        <Section
          title="Variantes"
          description="Cinco variantes: success, error, warning, info e quarks."
        >
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <DesignSystemButton
              variant="primary"
              onClick={() =>
                toast.success("Sucesso!", {
                  description: "Operação concluída",
                })
              }
            >
              Success
            </DesignSystemButton>

            <DesignSystemButton
              variant="danger"
              onClick={() =>
                toast.error("Erro!", {
                  description: "Algo deu errado",
                })
              }
            >
              Error
            </DesignSystemButton>

            <DesignSystemButton
              variant="outline"
              onClick={() =>
                toast.warning("Atenção!", {
                  description: "Verifique os dados",
                })
              }
            >
              Warning
            </DesignSystemButton>

            <DesignSystemButton
              variant="outline"
              onClick={() =>
                toast.info("Informação", {
                  description: "Nova atualização disponível",
                })
              }
            >
              Info
            </DesignSystemButton>

            <DesignSystemButton
              onClick={() =>
                toast.quarks("QUARKS!", {
                  description: "Toast com cor laranja",
                })
              }
            >
              QUARKS
            </DesignSystemButton>

            <DesignSystemButton
              variant="outline"
              onClick={() => toast.message("Mensagem simples")}
            >
              Message
            </DesignSystemButton>
          </div>

          <div className="mt-6">
            <CodeSnippet
              language="tsx"
              code={`import { toast } from './components/DesignSystemToast';

// Success (verde)
toast.success("Salvo!", { description: "Dados salvos" });

// Error (vermelho)
toast.error("Erro!", { description: "Falha na operação" });

// Warning (amarelo)
toast.warning("Atenção!", { description: "Verifique os dados" });

// Info (azul)
toast.info("Info", { description: "Atualização disponível" });

// QUARKS (laranja var(--action-primary))
toast.quarks("QUARKS!", { description: "Cor customizada" });

// Mensagem simples
toast.message("Operação concluída");`}
            />
          </div>
        </Section>

        {/* Com Descrição */}
        <Section
          title="Toast com Título e Descrição"
          description="Toasts suportam título e descrição opcional."
        >
          <div className="grid grid-cols-2 gap-4">
            <DesignSystemButton
              onClick={() =>
                toast.success("Projeto Criado!", {
                  description: "O projeto 'Residencial SP' foi criado com sucesso.",
                })
              }
            >
              Com Descrição
            </DesignSystemButton>

            <DesignSystemButton
              variant="outline"
              onClick={() => toast.success("Salvo com sucesso!")}
            >
              Apenas Título
            </DesignSystemButton>
          </div>

          <div className="mt-6">
            <CodeSnippet
              language="tsx"
              code={`// Com descrição
toast.success("Projeto Criado!", {
  description: "O projeto foi criado com sucesso"
});

// Apenas título
toast.success("Salvo com sucesso!");`}
            />
          </div>
        </Section>

        {/* Duração Customizada */}
        <Section
          title="Duração Customizada"
          description="Controle quanto tempo o toast fica visível."
        >
          <div className="grid grid-cols-3 gap-4">
            <DesignSystemButton
              size="sm"
              variant="outline"
              onClick={() =>
                toast.info("Toast rápido", { duration: 1000 })
              }
            >
              1 segundo
            </DesignSystemButton>

            <DesignSystemButton
              size="sm"
              variant="outline"
              onClick={() =>
                toast.info("Toast normal", { duration: 4000 })
              }
            >
              4 segundos (padrão)
            </DesignSystemButton>

            <DesignSystemButton
              size="sm"
              variant="outline"
              onClick={() =>
                toast.info("Toast longo", { duration: 10000 })
              }
            >
              10 segundos
            </DesignSystemButton>
          </div>

          <div className="mt-6">
            <CodeSnippet
              language="tsx"
              code={`// Duração customizada (em milissegundos)
toast.success("Mensagem", { duration: 1000 }); // 1 segundo
toast.success("Mensagem", { duration: 4000 }); // 4 segundos (padrão)
toast.success("Mensagem", { duration: 10000 }); // 10 segundos`}
            />
          </div>
        </Section>

        {/* Toast de Promise */}
        <Section
          title="Toast de Promise (Async)"
          description="Para operações assíncronas com loading, success e error."
        >
          <ExampleBlock>
            <DesignSystemButton
              onClick={() => {
                toast.promise(simulateAsyncOperation(), {
                  loading: "Salvando dados...",
                  success: "Dados salvos com sucesso!",
                  error: "Erro ao salvar dados",
                });
              }}
            >
              Simular Operação Assíncrona
            </DesignSystemButton>
          </ExampleBlock>

          <div className="mt-6">
            <CodeSnippet
              language="tsx"
              code={`// Promise toast - mostra loading, depois success ou error
const saveData = async () => {
  // Operação assíncrona
  const response = await api.save(data);
  return response;
};

toast.promise(saveData(), {
  loading: "Salvando dados...",
  success: "Dados salvos com sucesso!",
  error: "Erro ao salvar dados"
});

// Com função dinâmica no success/error
toast.promise(saveData(), {
  loading: "Salvando...",
  success: (data) => \`Salvo: \${data.name}\`,
  error: (err) => \`Erro: \${err.message}\`
});`}
            />
          </div>
        </Section>

        {/* Exemplos Práticos */}
        <Section
          title="Exemplos de Uso"
          description="Casos de uso comuns em aplicações."
        >
          <div className="space-y-6">
            <div>
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Confirmação de Ações</h4>
              <div className="grid grid-cols-2 gap-4">
                <DesignSystemButton
                  variant="primary"
                  onClick={() => {
                    // Simula salvamento
                    toast.success("Configurações Salvas!", {
                      description: "Suas preferências foram atualizadas",
                    });
                  }}
                >
                  Salvar Configurações
                </DesignSystemButton>

                <DesignSystemButton
                  variant="danger"
                  onClick={() => {
                    toast.success("Projeto Deletado", {
                      description: "O projeto foi removido permanentemente",
                    });
                  }}
                >
                  Deletar Projeto
                </DesignSystemButton>
              </div>
            </div>

            <div>
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Erros e Avisos</h4>
              <div className="grid grid-cols-2 gap-4">
                <DesignSystemButton
                  variant="outline"
                  onClick={() => {
                    toast.error("Falha na Conexão", {
                      description: "Não foi possível conectar ao servidor",
                    });
                  }}
                >
                  Simular Erro
                </DesignSystemButton>

                <DesignSystemButton
                  variant="outline"
                  onClick={() => {
                    toast.warning("Bateria Fraca", {
                      description: "Carga da bateria abaixo de 20%",
                    });
                  }}
                >
                  Simular Aviso
                </DesignSystemButton>
              </div>
            </div>

            <div>
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Informações do Sistema</h4>
              <div className="grid grid-cols-2 gap-4">
                <DesignSystemButton
                  variant="outline"
                  onClick={() => {
                    toast.info("Atualização Disponível", {
                      description: "Versão 2.1 disponível para download",
                    });
                  }}
                >
                  Nova Atualização
                </DesignSystemButton>

                <DesignSystemButton
                  variant="outline"
                  onClick={() => {
                    toast.quarks("QUARKS +Energia", {
                      description: "Sistema operando normalmente",
                    });
                  }}
                >
                  Status Sistema
                </DesignSystemButton>
              </div>
            </div>
          </div>
        </Section>

        {/* Diretrizes */}
        <Section
          title="Diretrizes de Uso"
          description="Boas práticas para uso de Toasts QUARKS."
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
              <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
                Faça
              </div>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• Use para feedback de ações imediatas</li>
                <li>• Mantenha mensagens curtas (1-2 linhas)</li>
                <li>• Use variante correta para o contexto</li>
                <li>• Adicione descrição quando necessário</li>
                <li>• Use promise toast para operações async</li>
                <li>• Permita dismiss manual (swipe)</li>
                <li>• Use duração apropriada (2-6 segundos)</li>
              </ul>
            </div>

            <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
              <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-600" />
                Não Faça
              </div>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• Não use para informações críticas (use Dialog)</li>
                <li>• Não mostre múltiplos toasts simultâneos</li>
                <li>• Não use mensagens muito longas</li>
                <li>• Não dependa de toast para ações importantes</li>
                <li>• Não use duração muito curta ({`<`}2s) ou longa ({`>`}10s)</li>
                <li>• Não abuse de toasts (spam)</li>
                <li>• Não use para validação de formulário (use Alert)</li>
              </ul>
            </div>
          </div>
        </Section>

        {/* Toast vs Alert vs Dialog */}
        <Section
          title="Toast vs Alert vs Dialog"
          description="Escolha o componente certo para cada situação."
        >
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Toast</h4>
              <p className="text-sm text-[hsl(var(--text-label))] mb-4">
                Feedback temporário e não-intrusivo
              </p>
              <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
                <li>✓ "Salvo com sucesso"</li>
                <li>✓ "Item adicionado ao carrinho"</li>
                <li>✓ "Email enviado"</li>
                <li>✓ "Copiado para área de transferência"</li>
                <li>✓ Ações completadas</li>
              </ul>
            </div>

            <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Alert</h4>
              <p className="text-sm text-[hsl(var(--text-label))] mb-4">
                Notificação inline contextual
              </p>
              <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
                <li>✓ Erros de validação</li>
                <li>✓ Avisos importantes</li>
                <li>✓ Status do sistema</li>
                <li>✓ Permanece até ser fechado</li>
                <li>✓ Informações contextuais</li>
              </ul>
            </div>

            <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Dialog</h4>
              <p className="text-sm text-[hsl(var(--text-label))] mb-4">
                Interrupção para ação crítica
              </p>
              <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
                <li>✓ Confirmações críticas</li>
                <li>✓ Deletar items</li>
                <li>✓ Formulários complexos</li>
                <li>✓ Precisa de resposta</li>
                <li>✓ Bloqueia interação</li>
              </ul>
            </div>
          </div>
        </Section>

        {/* Setup */}
        <Section
          title="Setup / Instalação"
          description="Como configurar Toasts no seu projeto."
        >
          <div className="space-y-4">
            <div>
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">1. Adicione o Toaster no App</h4>
              <CodeSnippet
                language="tsx"
                code={`import { Toaster } from './components/ui/sonner';

export default function App() {
  return (
    <>
      <Toaster />
      {/* Resto da aplicação */}
    </>
  );
}`}
              />
            </div>

            <div>
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">2. Use o toast em qualquer lugar</h4>
              <CodeSnippet
                language="tsx"
                code={`import { toast } from './components/DesignSystemToast';

function MyComponent() {
  const handleSave = () => {
    // Sua lógica
    toast.success("Salvo com sucesso!");
  };

  return <button onClick={handleSave}>Salvar</button>;
}`}
              />
            </div>
          </div>
        </Section>

        {/* API */}
        <Section
          title="API / Métodos"
          description="Métodos disponíveis no toast QUARKS."
        >
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-[hsl(var(--background-primary))]">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-[hsl(var(--text-emphasis))]">Método</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-[hsl(var(--text-emphasis))]">Parâmetros</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-[hsl(var(--text-emphasis))]">Descrição</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(var(--border-default))]">
                <tr>
                  <td className="px-6 py-4"><code className="text-xs">toast.success()</code></td>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">message, options</td>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Toast de sucesso (verde)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4"><code className="text-xs">toast.error()</code></td>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">message, options</td>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Toast de erro (vermelho)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4"><code className="text-xs">toast.warning()</code></td>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">message, options</td>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Toast de aviso (amarelo)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4"><code className="text-xs">toast.info()</code></td>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">message, options</td>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Toast informativo (azul)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4"><code className="text-xs">toast.quarks()</code></td>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">message, options</td>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Toast QUARKS (laranja)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4"><code className="text-xs">toast.message()</code></td>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">message, options</td>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Toast simples (neutro)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4"><code className="text-xs">toast.promise()</code></td>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">promise, messages</td>
                  <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Toast para promises</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Options Interface</h4>
            <CodeSnippet
              language="tsx"
              code={`interface ToastOptions {
  description?: string;  // Texto secundário
  duration?: number;     // Duração em ms (padrão: 4000)
}`}
            />
          </div>
        </Section>
      </DocumentationBlock>
    </>
  );
}
