import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemTooltip } from '../components/DesignSystemTooltip';
import { DesignSystemButton } from '../components/DesignSystemButton';
import { Info, HelpCircle, Zap, Settings, CheckCircle2, XCircle } from 'lucide-react';

export function TooltipPage() {
  return (
    <DocumentationBlock
      title="Tooltip"
      technicalName="Tooltip"
      category="Components"
      description="Dicas de contexto que aparecem ao passar o mouse. Tooltips QUARKS utilizam rounded-lg, aparecem com delay e suportam 4 posições."
    >
      {/* Anatomia */}
      <Section
        title="Anatomia"
        description="Estrutura e comportamento dos Tooltips QUARKS."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-8 shadow-sm">
          <div className="space-y-6">
            <ExampleBlock>
              <DesignSystemTooltip content="Este é um tooltip básico">
                <DesignSystemButton>Passe o mouse aqui</DesignSystemButton>
              </DesignSystemTooltip>
            </ExampleBlock>

            <div className="pt-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Border-radius:</strong> rounded-md (4px)</li>
                <li>• <strong>Background:</strong> gray-900 (dark) | gray-100 (light)</li>
                <li>• <strong>Delay:</strong> 200ms antes de aparecer</li>
                <li>• <strong>Arrow:</strong> Seta indicando elemento</li>
                <li>• <strong>Posições:</strong> top, bottom, left, right</li>
                <li>• <strong>Triggers:</strong> mouseEnter, focus</li>
                <li>• <strong>Max-width:</strong> max-w-xs para textos longos</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Posições */}
      <Section
        title="Posições"
        description="Quatro posições disponíveis: top, bottom, left, right."
      >
        <ExampleBlock>
          <div className="flex flex-wrap items-center justify-center gap-8 p-8">
            <DesignSystemTooltip content="Tooltip no topo" position="top">
              <DesignSystemButton size="sm">Top</DesignSystemButton>
            </DesignSystemTooltip>

            <DesignSystemTooltip content="Tooltip à direita" position="right">
              <DesignSystemButton size="sm">Right</DesignSystemButton>
            </DesignSystemTooltip>

            <DesignSystemTooltip content="Tooltip embaixo" position="bottom">
              <DesignSystemButton size="sm">Bottom</DesignSystemButton>
            </DesignSystemTooltip>

            <DesignSystemTooltip content="Tooltip à esquerda" position="left">
              <DesignSystemButton size="sm">Left</DesignSystemButton>
            </DesignSystemTooltip>
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { DesignSystemTooltip } from './components/DesignSystemTooltip';

<DesignSystemTooltip content="Texto" position="top">
  <button>Hover me</button>
</DesignSystemTooltip>

<DesignSystemTooltip content="Texto" position="right">
  <button>Hover me</button>
</DesignSystemTooltip>

<DesignSystemTooltip content="Texto" position="bottom">
  <button>Hover me</button>
</DesignSystemTooltip>

<DesignSystemTooltip content="Texto" position="left">
  <button>Hover me</button>
</DesignSystemTooltip>`}
          />
        </div>
      </Section>

      {/* Em Botões */}
      <Section
        title="Tooltips em Botões"
        description="Use para explicar ações de botões."
      >
        <ExampleBlock>
          <div className="flex flex-wrap gap-4">
            <DesignSystemTooltip content="Salvar alterações">
              <DesignSystemButton variant="primary">Salvar</DesignSystemButton>
            </DesignSystemTooltip>

            <DesignSystemTooltip content="Cancelar e descartar alterações">
              <DesignSystemButton variant="outline">Cancelar</DesignSystemButton>
            </DesignSystemTooltip>

            <DesignSystemTooltip content="Deletar permanentemente este item">
              <DesignSystemButton variant="danger">Deletar</DesignSystemButton>
            </DesignSystemTooltip>
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemTooltip content="Salvar alterações">
  <DesignSystemButton>Salvar</DesignSystemButton>
</DesignSystemTooltip>`}
          />
        </div>
      </Section>

      {/* Em Ícones */}
      <Section
        title="Tooltips em Ícones"
        description="Essencial para botões icon-only."
      >
        <ExampleBlock>
          <div className="flex items-center gap-6 justify-center">
            <DesignSystemTooltip content="Informações do sistema">
              <button className="p-3 rounded-full hover:bg-[hsl(var(--background-secondary))] transition-colors">
                <Info className="w-5 h-5 text-[hsl(var(--text-label))]" />
              </button>
            </DesignSystemTooltip>

            <DesignSystemTooltip content="Central de ajuda">
              <button className="p-3 rounded-full hover:bg-[hsl(var(--background-secondary))] transition-colors">
                <HelpCircle className="w-5 h-5 text-[hsl(var(--text-label))]" />
              </button>
            </DesignSystemTooltip>

            <DesignSystemTooltip content="Produção de energia em tempo real">
              <button className="p-3 rounded-full hover:bg-[hsl(var(--background-secondary))] transition-colors">
                <Zap className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              </button>
            </DesignSystemTooltip>

            <DesignSystemTooltip content="Configurações do sistema">
              <button className="p-3 rounded-full hover:bg-[hsl(var(--background-secondary))] transition-colors">
                <Settings className="w-5 h-5 text-[hsl(var(--text-label))]" />
              </button>
            </DesignSystemTooltip>
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { Info } from 'lucide-react';

<DesignSystemTooltip content="Informações do sistema">
  <button>
    <Info className="w-5 h-5" />
  </button>
</DesignSystemTooltip>`}
          />
        </div>
      </Section>

      {/* Texto Longo */}
      <Section
        title="Tooltip com Texto Longo"
        description="Tooltips suportam textos mais longos (max-w-xs)."
      >
        <ExampleBlock>
          <div className="flex justify-center">
            <DesignSystemTooltip
              content="Este é um tooltip com um texto mais longo para demonstrar como ele se comporta quando o conteúdo excede o tamanho normal. O tooltip automaticamente quebra o texto."
              position="top"
            >
              <DesignSystemButton variant="outline">
                Hover para texto longo
              </DesignSystemButton>
            </DesignSystemTooltip>
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemTooltip
  content="Este é um tooltip com texto mais longo que quebra automaticamente..."
>
  <button>Hover me</button>
</DesignSystemTooltip>`}
          />
        </div>
      </Section>

      {/* Delay Customizado */}
      <Section
        title="Delay Customizado"
        description="Controle o tempo de espera antes do tooltip aparecer."
      >
        <ExampleBlock>
          <div className="flex flex-wrap gap-4 justify-center">
            <DesignSystemTooltip content="Aparece instantaneamente" delay={0}>
              <DesignSystemButton size="sm" variant="outline">
                Delay 0ms
              </DesignSystemButton>
            </DesignSystemTooltip>

            <DesignSystemTooltip content="Aparece rápido" delay={100}>
              <DesignSystemButton size="sm" variant="outline">
                Delay 100ms
              </DesignSystemButton>
            </DesignSystemTooltip>

            <DesignSystemTooltip content="Delay padrão" delay={200}>
              <DesignSystemButton size="sm" variant="outline">
                Delay 200ms (padrão)
              </DesignSystemButton>
            </DesignSystemTooltip>

            <DesignSystemTooltip content="Aparece devagar" delay={500}>
              <DesignSystemButton size="sm" variant="outline">
                Delay 500ms
              </DesignSystemButton>
            </DesignSystemTooltip>
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemTooltip content="Texto" delay={0}>
  <button>Sem delay</button>
</DesignSystemTooltip>

<DesignSystemTooltip content="Texto" delay={200}>
  <button>Delay padrão</button>
</DesignSystemTooltip>

<DesignSystemTooltip content="Texto" delay={500}>
  <button>Delay longo</button>
</DesignSystemTooltip>`}
          />
        </div>
      </Section>

      {/* Disabled */}
      <Section
        title="Tooltip Desabilitado"
        description="Desabilite tooltip quando não for necessário."
      >
        <ExampleBlock>
          <div className="flex gap-4">
            <DesignSystemTooltip content="Este tooltip está habilitado" disabled={false}>
              <DesignSystemButton>Tooltip Ativo</DesignSystemButton>
            </DesignSystemTooltip>

            <DesignSystemTooltip content="Este não vai aparecer" disabled={true}>
              <DesignSystemButton variant="outline">Tooltip Desabilitado</DesignSystemButton>
            </DesignSystemTooltip>
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`const [showHelp, setShowHelp] = useState(false);

<DesignSystemTooltip
  content="Dica de ajuda"
  disabled={!showHelp}
>
  <button>Botão</button>
</DesignSystemTooltip>`}
          />
        </div>
      </Section>

      {/* Exemplo: Dashboard */}
      <Section
        title="Exemplo: Dashboard com Tooltips"
        description="Tooltips fornecendo contexto em um dashboard."
      >
        <ExampleBlock>
          <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-6">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-6">Monitoramento de Energia</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <DesignSystemTooltip
                content="Total de energia gerada pelos painéis solares hoje"
                position="top"
              >
                <div className="p-4 bg-[hsl(var(--background-secondary))] rounded-lg cursor-help">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[hsl(var(--text-muted))] text-xs">Geração</span>
                    <Info className="w-4 h-4 text-[hsl(var(--text-muted))]" />
                  </div>
                  <div className="text-[hsl(var(--text-emphasis))] text-2xl">45.2 kWh</div>
                </div>
              </DesignSystemTooltip>

              <DesignSystemTooltip
                content="Energia consumida pela residência hoje"
                position="top"
              >
                <div className="p-4 bg-[hsl(var(--background-secondary))] rounded-lg cursor-help">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[hsl(var(--text-muted))] text-xs">Consumo</span>
                    <Info className="w-4 h-4 text-[hsl(var(--text-muted))]" />
                  </div>
                  <div className="text-[hsl(var(--text-emphasis))] text-2xl">38.7 kWh</div>
                </div>
              </DesignSystemTooltip>

              <DesignSystemTooltip
                content="Economia em reais calculada com base na tarifa atual"
                position="top"
              >
                <div className="p-4 bg-[hsl(var(--background-secondary))] rounded-lg cursor-help">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[hsl(var(--text-muted))] text-xs">Economia</span>
                    <Info className="w-4 h-4 text-[hsl(var(--text-muted))]" />
                  </div>
                  <div className="text-[hsl(var(--action-primary))] text-2xl">R$ 42,50</div>
                </div>
              </DesignSystemTooltip>

              <DesignSystemTooltip
                content="Eficiência do sistema comparada com a capacidade instalada"
                position="top"
              >
                <div className="p-4 bg-[hsl(var(--background-secondary))] rounded-lg cursor-help">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[hsl(var(--text-muted))] text-xs">Eficiência</span>
                    <Info className="w-4 h-4 text-[hsl(var(--text-muted))]" />
                  </div>
                  <div className="text-[hsl(var(--text-emphasis))] text-2xl">92%</div>
                </div>
              </DesignSystemTooltip>
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para uso de Tooltips QUARKS."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use para botões icon-only (sem label)</li>
              <li>• Forneça informações complementares</li>
              <li>• Mantenha textos concisos (1-2 linhas)</li>
              <li>• Use delay apropriado (100-300ms)</li>
              <li>• Posicione para não cobrir conteúdo</li>
              <li>• Use em elementos interativos</li>
              <li>• Adicione cursor:help quando apropriado</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não use para informações críticas</li>
              <li>• Não crie textos muito longos ({`>`}3 linhas)</li>
              <li>• Não use em mobile (não há hover)</li>
              <li>• Não duplique informação já visível</li>
              <li>• Não use delay muito longo ({`>`}500ms)</li>
              <li>• Não coloque links ou botões dentro</li>
              <li>• Não force usuário a depender de tooltip</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Tooltip vs Popover */}
      <Section
        title="Tooltip vs Popover vs Dialog"
        description="Quando usar cada componente."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Tooltip</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Dica rápida ao passar o mouse
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>✓ Explicação de ícones</li>
              <li>✓ Informações complementares</li>
              <li>✓ Descrição curta de ações</li>
              <li>✓ Apenas texto simples</li>
              <li>✓ Hover ou focus</li>
              <li>✓ Não-interativo</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Popover</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Conteúdo rico ao clicar
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>✓ Menus de ações</li>
              <li>✓ Filtros e configurações</li>
              <li>✓ Formulários pequenos</li>
              <li>✓ Conteúdo interativo</li>
              <li>✓ Click para abrir</li>
              <li>✓ Pode ter botões/links</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Dialog</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Conteúdo principal modal
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>✓ Formulários complexos</li>
              <li>✓ Confirmações críticas</li>
              <li>✓ Conteúdo extenso</li>
              <li>✓ Precisa de foco total</li>
              <li>✓ Bloqueia página</li>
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
                <strong className="text-[hsl(var(--text-emphasis))]">Triggers múltiplos:</strong> Aparece no hover e no focus (teclado)
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Delay apropriado:</strong> 200ms evita tooltips acidentais
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Alto contraste:</strong> Fundo escuro com texto claro
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Animação suave:</strong> Fade-in e zoom sutil
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">⚠</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Limitação mobile:</strong> Não funciona em touch (sem hover)
              </div>
            </li>
          </ul>
        </div>
      </Section>

      {/* API Props */}
      <Section
        title="API / Props"
        description="Propriedades disponíveis para o DesignSystemTooltip."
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
                <td className="px-6 py-4"><code className="text-xs">content</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string | ReactNode</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Conteúdo do tooltip</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">children</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">ReactNode</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Elemento trigger</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">position</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">top</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">top | bottom | left | right</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">delay</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">number</td>
                <td className="px-6 py-4"><code className="text-xs">200</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Delay em ms</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">disabled</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">false</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Desabilita tooltip</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
    </DocumentationBlock>
  );
}

