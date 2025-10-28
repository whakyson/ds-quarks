import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemAlert } from '../components/DesignSystemAlert';
import { Zap, Leaf, TrendingUp, CheckCircle2, XCircle } from 'lucide-react';

export function AlertPage() {
  const [showInfo, setShowInfo] = useState(true);
  const [showSuccess, setShowSuccess] = useState(true);
  const [showWarning, setShowWarning] = useState(true);
  const [showError, setShowError] = useState(true);

  return (
    <DocumentationBlock
      title="Alert"
      technicalName="Alert / Notification"
      category="Components"
      description="Avisos e notificações inline para informações importantes. Alerts QUARKS utilizam rounded-lg, cores semânticas e suportam ícones personalizados."
    >
      {/* Anatomia */}
      <Section
        title="Anatomia"
        description="Estrutura e elementos que compõem o Alert QUARKS."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-8 shadow-sm">
          <div className="space-y-6">
            <ExampleBlock>
              <DesignSystemAlert variant="info" title="Informação Importante">
                Este é um exemplo de alert informativo com título e ícone padrão.
              </DesignSystemAlert>
            </ExampleBlock>

            <div className="pt-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Border-radius:</strong> rounded-md (4px)</li>
                <li>• <strong>Ícone:</strong> Automático por variante (customizável)</li>
                <li>• <strong>Cores:</strong> Semânticas (info, success, warning, error)</li>
                <li>• <strong>Título:</strong> Opcional, em negrito</li>
                <li>• <strong>Botão fechar:</strong> Opcional via onClose</li>
                <li>• <strong>Layout:</strong> Flex com ícone, conteúdo e close</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Variantes */}
      <Section
        title="Variantes"
        description="Quatro variantes semânticas: info, success, warning, error."
      >
        <div className="space-y-4">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Info (Informação)</h4>
            <ExampleBlock>
              <DesignSystemAlert variant="info" title="Nova Atualização Disponível">
                A versão 2.0 do sistema QUARKS já está disponível. Faça a atualização para aproveitar as novas funcionalidades.
              </DesignSystemAlert>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Success (Sucesso)</h4>
            <ExampleBlock>
              <DesignSystemAlert variant="success" title="Operação Concluída">
                Seu sistema solar foi instalado com sucesso! Você já pode começar a gerar energia limpa.
              </DesignSystemAlert>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Warning (Aviso)</h4>
            <ExampleBlock>
              <DesignSystemAlert variant="warning" title="Atenção">
                A produção de energia está 15% abaixo do esperado. Verifique se há sujeira nos painéis.
              </DesignSystemAlert>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Error (Erro)</h4>
            <ExampleBlock>
              <DesignSystemAlert variant="error" title="Erro de Conexão">
                Não foi possível conectar ao inversor. Verifique a conexão de rede e tente novamente.
              </DesignSystemAlert>
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { DesignSystemAlert } from './components/DesignSystemAlert';

<DesignSystemAlert variant="info" title="Título">
  Mensagem informativa...
</DesignSystemAlert>

<DesignSystemAlert variant="success" title="Sucesso!">
  Operação concluída com sucesso
</DesignSystemAlert>

<DesignSystemAlert variant="warning" title="Atenção">
  Aviso importante
</DesignSystemAlert>

<DesignSystemAlert variant="error" title="Erro">
  Algo deu errado
</DesignSystemAlert>`}
          />
        </div>
      </Section>

      {/* Com Botão Fechar */}
      <Section
        title="Alert com Botão Fechar"
        description="Adicione callback onClose para permitir dismissal."
      >
        <div className="space-y-4">
          {showInfo && (
            <DesignSystemAlert
              variant="info"
              title="Dica Útil"
              onClose={() => setShowInfo(false)}
            >
              Clique no X para fechar este alert.
            </DesignSystemAlert>
          )}

          {showSuccess && (
            <DesignSystemAlert
              variant="success"
              title="Salvo com Sucesso"
              onClose={() => setShowSuccess(false)}
            >
              Suas alterações foram salvas.
            </DesignSystemAlert>
          )}

          {!showInfo && !showSuccess && (
            <div className="p-4 text-center text-[hsl(var(--text-label))] bg-[hsl(var(--background-secondary))] rounded-lg">
              <p className="mb-3">Todos os alerts foram fechados!</p>
              <button
                onClick={() => {
                  setShowInfo(true);
                  setShowSuccess(true);
                }}
                className="px-4 py-2 bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] rounded-full text-sm"
              >
                Mostrar Novamente
              </button>
            </div>
          )}
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`const [show, setShow] = useState(true);

{show && (
  <DesignSystemAlert
    variant="info"
    title="Título"
    onClose={() => setShow(false)}
  >
    Conteúdo do alert
  </DesignSystemAlert>
)}`}
          />
        </div>
      </Section>

      {/* Sem Título */}
      <Section
        title="Alert sem Título"
        description="Alerts podem ter apenas conteúdo, sem título."
      >
        <div className="space-y-4">
          <ExampleBlock>
            <DesignSystemAlert variant="info">
              Este alert não tem título, apenas a mensagem principal.
            </DesignSystemAlert>
          </ExampleBlock>

          <ExampleBlock>
            <DesignSystemAlert variant="success">
              Configurações salvas automaticamente às 14:30
            </DesignSystemAlert>
          </ExampleBlock>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`// Sem título
<DesignSystemAlert variant="info">
  Apenas a mensagem
</DesignSystemAlert>`}
          />
        </div>
      </Section>

      {/* Ícones Customizados */}
      <Section
        title="Ícones Customizados"
        description="Substitua o ícone padrão por um personalizado."
      >
        <div className="space-y-4">
          <ExampleBlock>
            <DesignSystemAlert
              variant="success"
              title="Energia Limpa"
              icon={<Leaf className="w-5 h-5" />}
            >
              Seu sistema gerou 500 kWh este mês, evitando a emissão de 250kg de CO₂.
            </DesignSystemAlert>
          </ExampleBlock>

          <ExampleBlock>
            <DesignSystemAlert
              variant="info"
              title="Alta Performance"
              icon={<Zap className="w-5 h-5" />}
            >
              Sistema operando em capacidade máxima: 10.5 kWp
            </DesignSystemAlert>
          </ExampleBlock>

          <ExampleBlock>
            <DesignSystemAlert
              variant="warning"
              title="Pico de Produção"
              icon={<TrendingUp className="w-5 h-5" />}
            >
              Geração acima da média hoje! Aproveite para usar aparelhos de alto consumo.
            </DesignSystemAlert>
          </ExampleBlock>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { Leaf } from 'lucide-react';

<DesignSystemAlert
  variant="success"
  title="Energia Limpa"
  icon={<Leaf className="w-5 h-5" />}
>
  Mensagem com ícone personalizado
</DesignSystemAlert>`}
          />
        </div>
      </Section>

      {/* Conteúdo Rico */}
      <Section
        title="Alert com Conteúdo Rico"
        description="Alerts podem conter múltiplos parágrafos, listas e links."
      >
        <ExampleBlock>
          <DesignSystemAlert variant="info" title="Manutenção Preventiva Recomendada">
            <div className="space-y-3">
              <p>
                Para manter seu sistema operando com eficiência máxima, recomendamos:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Limpeza dos painéis a cada 6 meses</li>
                <li>Inspeção visual mensal</li>
                <li>Verificação das conexões elétricas anualmente</li>
              </ul>
              <p>
                <a href="#" className="text-blue-600 hover:underline">
                  Agende uma manutenção agora →
                </a>
              </p>
            </div>
          </DesignSystemAlert>
        </ExampleBlock>
      </Section>

      {/* Exemplos de Uso */}
      <Section
        title="Exemplos de Uso Contextualizados"
        description="Alerts em contextos reais da aplicação."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Validação de Formulário</h4>
            <ExampleBlock>
              <DesignSystemAlert variant="error" title="Erros no Formulário">
                <ul className="list-disc list-inside space-y-1">
                  <li>O campo "Nome" é obrigatório</li>
                  <li>Email inválido</li>
                  <li>A potência deve ser maior que zero</li>
                </ul>
              </DesignSystemAlert>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Status do Sistema</h4>
            <ExampleBlock>
              <DesignSystemAlert variant="success" title="Sistema Online">
                Todos os componentes estão funcionando corretamente. Última verificação: há 2 minutos.
              </DesignSystemAlert>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Aviso de Manutenção</h4>
            <ExampleBlock>
              <DesignSystemAlert variant="warning" title="Manutenção Programada">
                O sistema estará em manutenção no dia 15/12 das 02:00 às 06:00. Durante este período, 
                os dados não serão atualizados.
              </DesignSystemAlert>
            </ExampleBlock>
          </div>
        </div>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para uso de Alerts QUARKS."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use para informações importantes no contexto</li>
              <li>• Escolha a variante correta (info/success/warning/error)</li>
              <li>• Forneça títulos claros e concisos</li>
              <li>• Permita fechar quando apropriado</li>
              <li>• Use ícones personalizados quando relevante</li>
              <li>• Mantenha mensagens curtas e objetivas</li>
              <li>• Posicione próximo ao contexto relevante</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não use para confirmações temporárias (use Toast)</li>
              <li>• Não empilhe múltiplos alerts do mesmo tipo</li>
              <li>• Não use para ações críticas (use Dialog)</li>
              <li>• Não omita ícones (reduz scan visual)</li>
              <li>• Não use cores incorretas para o contexto</li>
              <li>• Não crie mensagens muito longas</li>
              <li>• Não force alerts permanentes sem onClose</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Alert vs Toast vs Dialog */}
      <Section
        title="Alert vs Toast vs Dialog"
        description="Quando usar cada tipo de notificação."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Alert</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Notificação inline contextual
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>✓ Avisos importantes</li>
              <li>✓ Erros de validação</li>
              <li>✓ Status do sistema</li>
              <li>✓ Informações contextuais</li>
              <li>✓ Permanente até ser fechado</li>
              <li>✓ Parte do fluxo da página</li>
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
              <li>✓ Não bloqueia interface</li>
              <li>✓ Canto da tela</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Dialog</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Interrupção modal para ação
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>✓ Confirmações críticas</li>
              <li>✓ Ações destrutivas</li>
              <li>✓ Precisa de resposta</li>
              <li>✓ Formulários complexos</li>
              <li>✓ Bloqueia interação</li>
              <li>✓ Centro da tela</li>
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
                <strong className="text-[hsl(var(--text-emphasis))]">Cores semânticas:</strong> Verde (sucesso), amarelo (aviso), vermelho (erro), azul (info)
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Ícones visuais:</strong> Não depende apenas de cor para significado
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Contraste adequado:</strong> Texto legível em todos os backgrounds
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Botão fechar acessível:</strong> Área clicável adequada
              </div>
            </li>
          </ul>
        </div>
      </Section>

      {/* API Props */}
      <Section
        title="API / Props"
        description="Propriedades disponíveis para o DesignSystemAlert."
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
                <td className="px-6 py-4"><code className="text-xs">variant</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">info</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">info | success | warning | error</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">title</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Título opcional</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">children</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">ReactNode</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Conteúdo do alert</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">icon</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">ReactNode</td>
                <td className="px-6 py-4"><code className="text-xs">auto</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Ícone customizado</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">onClose</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">function</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Callback ao fechar</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">className</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">""</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Classes adicionais</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
    </DocumentationBlock>
  );
}


