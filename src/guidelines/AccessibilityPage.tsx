import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { Eye, Keyboard, MousePointer, Volume2, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

export function AccessibilityPage() {
  return (
    <DocumentationBlock
      title="Acessibilidade"
      category="Guidelines"
      description="Diretrizes e práticas para garantir que todos os produtos QUARKS +Energia sejam acessíveis a todos os usuários, independente de suas capacidades."
    >
      {/* Introdução */}
      <Section
        title="Compromisso com Acessibilidade"
        description="Nossa abordagem para criar experiências inclusivas."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-8 shadow-sm">
          <p className="text-[hsl(var(--text-label))] leading-relaxed mb-4">
            A QUARKS +Energia está comprometida em garantir que todos os nossos produtos digitais 
            sejam acessíveis a todas as pessoas, incluindo aquelas com deficiências visuais, 
            auditivas, motoras e cognitivas.
          </p>
          <p className="text-[hsl(var(--text-label))] leading-relaxed mb-4">
            Seguimos as <strong className="text-[hsl(var(--text-emphasis))]">WCAG 2.1 nível AA</strong> 
            {' '}como padrão mínimo de conformidade, com objetivo de alcançar AAA sempre que possível.
          </p>
          <div className="flex items-start gap-3 p-4 bg-[hsl(var(--background-primary))] rounded-md border border-[hsl(var(--border-default))]">
            <AlertCircle className="w-5 h-5 text-[hsl(var(--action-primary))] flex-shrink-0 mt-0.5" />
            <p className="text-sm text-[hsl(var(--text-label))]">
              Acessibilidade não é um recurso opcional - é um requisito fundamental 
              em todos os nossos componentes e padrões.
            </p>
          </div>
        </div>
      </Section>

      {/* Pilares da Acessibilidade */}
      <Section
        title="Pilares WCAG"
        description="Os quatro princípios fundamentais de acessibilidade web."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <Eye className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              1. Perceptível
            </h3>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4 leading-relaxed">
              Informações e componentes devem ser apresentados de forma que os usuários possam percebê-los.
            </p>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Forneça alternativas textuais para conteúdo não-textual
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Garanta contraste adequado entre texto e fundo
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Não use apenas cor para transmitir informação
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Permita redimensionamento de texto até 200%
              </li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <Keyboard className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              2. Operável
            </h3>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4 leading-relaxed">
              Componentes de interface e navegação devem ser operáveis por todos.
            </p>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Toda funcionalidade acessível via teclado
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Tempo suficiente para ler e usar conteúdo
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Evite conteúdo que cause convulsões
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Forneça formas de navegação e localização
              </li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <Volume2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              3. Compreensível
            </h3>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4 leading-relaxed">
              Informações e operações devem ser compreensíveis.
            </p>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Texto legível e compreensível
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Conteúdo aparece e opera de forma previsível
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Ajude usuários a evitar e corrigir erros
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Forneça labels e instruções claras
              </li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <MousePointer className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              4. Robusto
            </h3>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4 leading-relaxed">
              Conteúdo deve ser robusto o suficiente para funcionar com tecnologias assistivas.
            </p>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                HTML semântico e válido
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                ARIA usado corretamente
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Compatível com leitores de tela
              </li>
              <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-[hsl(var(--action-primary))]">
                Funciona em diferentes navegadores
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Contraste de Cores */}
      <Section
        title="Contraste de Cores"
        description="Requisitos mínimos de contraste para textos e componentes."
      >
        <div className="space-y-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Ratios de Contraste</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-[hsl(var(--background-primary))] rounded-md border border-[hsl(var(--border-default))]">
                <div className="text-2xl mb-2">4.5:1</div>
                <div className="text-sm text-[hsl(var(--text-label))]">
                  Texto normal (AA)
                </div>
              </div>
              <div className="p-4 bg-[hsl(var(--background-primary))] rounded-md border border-[hsl(var(--border-default))]">
                <div className="text-2xl mb-2">3:1</div>
                <div className="text-sm text-[hsl(var(--text-label))]">
                  Texto grande (AA)
                </div>
              </div>
              <div className="p-4 bg-[hsl(var(--background-primary))] rounded-md border border-[hsl(var(--border-default))]">
                <div className="text-2xl mb-2">7:1</div>
                <div className="text-sm text-[hsl(var(--text-label))]">
                  Texto normal (AAA)
                </div>
              </div>
            </div>
          </div>

          <ExampleBlock>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <CheckCircle2 className="w-5 h-5 text-[hsl(var(--quarks-orange-600))] flex-shrink-0" />
                <div className="flex-1 p-4 rounded-md" style={{ backgroundColor: '#FFFFFF' }}>
                  <p style={{ color: '#1A1A1A' }}>
                    Contraste adequado: 15.8:1 (AAA)
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <CheckCircle2 className="w-5 h-5 text-[hsl(var(--quarks-orange-600))] flex-shrink-0" />
                <div className="flex-1 p-4 rounded-md" style={{ backgroundColor: 'var(--action-primary)' }}>
                  <p style={{ color: '#FFFFFF' }}>
                    Contraste adequado: 4.52:1 (AA)
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <XCircle className="w-5 h-5 text-[hsl(var(--quarks-error-500))] flex-shrink-0" />
                <div className="flex-1 p-4 rounded-md" style={{ backgroundColor: '#F5F5F5' }}>
                  <p style={{ color: '#CCCCCC' }}>
                    Contraste insuficiente: 1.8:1 (Falha)
                  </p>
                </div>
              </div>
            </div>
          </ExampleBlock>
        </div>
      </Section>

      {/* Navegação por Teclado */}
      <Section
        title="Navegação por Teclado"
        description="Atalhos e padrões de navegação sem mouse."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Teclas Principais</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <kbd className="px-3 py-1 rounded-md bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] text-sm">Tab</kbd>
                <span className="text-sm text-[hsl(var(--text-label))]">Próximo elemento focável</span>
              </div>
              <div className="flex items-center gap-3">
                <kbd className="px-3 py-1 rounded-md bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] text-sm">Shift + Tab</kbd>
                <span className="text-sm text-[hsl(var(--text-label))]">Elemento anterior</span>
              </div>
              <div className="flex items-center gap-3">
                <kbd className="px-3 py-1 rounded-md bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] text-sm">Enter</kbd>
                <span className="text-sm text-[hsl(var(--text-label))]">Ativar elemento</span>
              </div>
              <div className="flex items-center gap-3">
                <kbd className="px-3 py-1 rounded-md bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] text-sm">Space</kbd>
                <span className="text-sm text-[hsl(var(--text-label))]">Ativar botão/checkbox</span>
              </div>
              <div className="flex items-center gap-3">
                <kbd className="px-3 py-1 rounded-md bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] text-sm">Esc</kbd>
                <span className="text-sm text-[hsl(var(--text-label))]">Fechar modal/dropdown</span>
              </div>
              <div className="flex items-center gap-3">
                <kbd className="px-3 py-1 rounded-md bg-[hsl(var(--background-primary))] border border-[hsl(var(--border-default))] text-sm">←↑→↓</kbd>
                <span className="text-sm text-[hsl(var(--text-label))]">Navegar em listas/menus</span>
              </div>
            </div>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Boas Práticas</h4>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li className="pl-4 relative before:content-['✓'] before:absolute before:left-0 before:text-[hsl(var(--quarks-orange-600))]">
                Ordem de foco lógica e previsível
              </li>
              <li className="pl-4 relative before:content-['✓'] before:absolute before:left-0 before:text-[hsl(var(--quarks-orange-600))]">
                Indicador de foco sempre visível
              </li>
              <li className="pl-4 relative before:content-['✓'] before:absolute before:left-0 before:text-[hsl(var(--quarks-orange-600))]">
                Evite armadilhas de teclado
              </li>
              <li className="pl-4 relative before:content-['✓'] before:absolute before:left-0 before:text-[hsl(var(--quarks-orange-600))]">
                Skip links para conteúdo principal
              </li>
              <li className="pl-4 relative before:content-['✓'] before:absolute before:left-0 before:text-[hsl(var(--quarks-orange-600))]">
                Atalhos customizados documentados
              </li>
              <li className="pl-4 relative before:content-['✓'] before:absolute before:left-0 before:text-[hsl(var(--quarks-orange-600))]">
                Teste sem usar mouse
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* ARIA */}
      <Section
        title="Atributos ARIA"
        description="Uso correto de ARIA para melhorar acessibilidade."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
          <p className="text-sm text-[hsl(var(--text-label))] mb-6 leading-relaxed">
            ARIA (Accessible Rich Internet Applications) fornece atributos adicionais para 
            tornar aplicações web mais acessíveis. Use-os apenas quando HTML semântico não for suficiente.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Atributos Comuns</h4>
              <div className="space-y-3 text-sm">
                <div>
                  <code className="text-[hsl(var(--action-primary))]">aria-label</code>
                  <p className="text-[hsl(var(--text-label))] mt-1">
                    Label acessível quando não há texto visível
                  </p>
                </div>
                <div>
                  <code className="text-[hsl(var(--action-primary))]">aria-labelledby</code>
                  <p className="text-[hsl(var(--text-label))] mt-1">
                    Referencia ID de elemento que labela este
                  </p>
                </div>
                <div>
                  <code className="text-[hsl(var(--action-primary))]">aria-describedby</code>
                  <p className="text-[hsl(var(--text-label))] mt-1">
                    Referencia ID de descrição adicional
                  </p>
                </div>
                <div>
                  <code className="text-[hsl(var(--action-primary))]">aria-hidden</code>
                  <p className="text-[hsl(var(--text-label))] mt-1">
                    Oculta elemento de tecnologias assistivas
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Estados e Propriedades</h4>
              <div className="space-y-3 text-sm">
                <div>
                  <code className="text-[hsl(var(--action-primary))]">aria-expanded</code>
                  <p className="text-[hsl(var(--text-label))] mt-1">
                    Indica se elemento está expandido
                  </p>
                </div>
                <div>
                  <code className="text-[hsl(var(--action-primary))]">aria-selected</code>
                  <p className="text-[hsl(var(--text-label))] mt-1">
                    Indica se item está selecionado
                  </p>
                </div>
                <div>
                  <code className="text-[hsl(var(--action-primary))]">aria-disabled</code>
                  <p className="text-[hsl(var(--text-label))] mt-1">
                    Indica elemento desabilitado
                  </p>
                </div>
                <div>
                  <code className="text-[hsl(var(--action-primary))]">aria-live</code>
                  <p className="text-[hsl(var(--text-label))] mt-1">
                    Região de conteúdo dinâmico
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Checklist */}
      <Section
        title="Checklist de Acessibilidade"
        description="Itens essenciais a verificar antes de publicar."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Visual e Conteúdo</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Contraste mínimo 4.5:1 para textos</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Informação não transmitida apenas por cor</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Texto redimensionável até 200%</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Imagens com alt text descritivo</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Headings em ordem hierárquica</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Interação e Código</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>100% navegável por teclado</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Foco visível em todos os elementos</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Labels associadas a inputs</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>ARIA usado corretamente</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Testado com leitor de tela</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Ferramentas */}
      <Section
        title="Ferramentas de Teste"
        description="Recursos para validar acessibilidade."
      >
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-4 shadow-sm">
            <h5 className="text-[hsl(var(--text-emphasis))] mb-2">Extensões Browser</h5>
            <ul className="space-y-1 text-sm text-[hsl(var(--text-label))]">
              <li>• axe DevTools</li>
              <li>• WAVE Evaluation Tool</li>
              <li>• Lighthouse (Chrome)</li>
            </ul>
          </div>
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-4 shadow-sm">
            <h5 className="text-[hsl(var(--text-emphasis))] mb-2">Leitores de Tela</h5>
            <ul className="space-y-1 text-sm text-[hsl(var(--text-label))]">
              <li>• NVDA (Windows)</li>
              <li>• JAWS (Windows)</li>
              <li>• VoiceOver (macOS/iOS)</li>
            </ul>
          </div>
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-4 shadow-sm">
            <h5 className="text-[hsl(var(--text-emphasis))] mb-2">Validadores</h5>
            <ul className="space-y-1 text-sm text-[hsl(var(--text-label))]">
              <li>• W3C Markup Validator</li>
              <li>• Contrast Checker</li>
              <li>• Pa11y</li>
            </ul>
          </div>
        </div>
      </Section>
    </DocumentationBlock>
  );
}
