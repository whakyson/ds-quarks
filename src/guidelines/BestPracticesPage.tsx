import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { CheckCircle2, XCircle, Code, Palette, Layout, Zap } from 'lucide-react';
import { DesignSystemBadge } from '../components/DesignSystemBadge';
import { responsiveBreakpoints } from '../foundation/data';

export function BestPracticesPage() {
  const formatBreakpointRange = (min: number, max?: number) => {
    const formattedMin = `${min}px`;
    if (typeof max === 'number') {
      return `${formattedMin} – ${max}px`;
    }
    return `≥ ${formattedMin}`;
  };

  return (
    <DocumentationBlock
      title="Melhores Práticas"
      category="Guidelines"
      description="Diretrizes e recomendações para criar experiências de alta qualidade usando o Design System Engenharia Humana."
    >
      {/* Design */}
      <Section title="Design" description="Práticas recomendadas para designers.">
        <div className="space-y-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Palette className="w-6 h-6 text-[hsl(var(--action-primary))]" />
              <h4 className="text-[hsl(var(--text-emphasis))]">Uso de Tokens e Componentes</h4>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-5 h-5 text-[hsl(var(--quarks-orange-600))]" />
                  <h5 className="text-[hsl(var(--text-body))]">Faça</h5>
                </div>
                <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                  <li>• Sempre use tokens CSS do Design System</li>
                  <li>• Reutilize componentes existentes</li>
                  <li>• Mantenha consistência visual em todas as telas</li>
                  <li>• Consulte a documentação antes de criar novos elementos</li>
                  <li>• Use a paleta de cores oficial QUARKS</li>
                </ul>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <XCircle className="w-5 h-5 text-[hsl(var(--quarks-error-500))]" />
                  <h5 className="text-[hsl(var(--text-body))]">Evite</h5>
                </div>
                <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                  <li>• Criar valores customizados de cores ou espaçamentos</li>
                  <li>• Duplicar componentes existentes</li>
                  <li>• Variar estilos sem motivo</li>
                  <li>• Ignorar padrões estabelecidos</li>
                  <li>• Usar cores fora da paleta aprovada</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Layout className="w-6 h-6 text-[hsl(var(--action-primary))]" />
              <h4 className="text-[hsl(var(--text-body))]">Layout e Hierarquia</h4>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-5 h-5 text-[hsl(var(--quarks-orange-600))]" />
                  <h5 className="text-[hsl(var(--text-body))]">Faça</h5>
                </div>
                <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                  <li>• Estabeleça hierarquia clara com tamanhos e pesos</li>
                  <li>• Use grid de 4px para espaçamentos</li>
                  <li>• Crie fluxos lógicos de leitura (F-pattern, Z-pattern)</li>
                  <li>• Agrupe elementos relacionados</li>
                  <li>• Use white space para respirar</li>
                </ul>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <XCircle className="w-5 h-5 text-[hsl(var(--quarks-error-500))]" />
                  <h5 className="text-[hsl(var(--text-body))]">Evite</h5>
                </div>
                <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                  <li>• Layouts muito densos sem respiro</li>
                  <li>• Espaçamentos irregulares ou aleatórios</li>
                  <li>• Múltiplos pontos focais competindo</li>
                  <li>• Elementos desalinhados</li>
                  <li>• Excesso de elementos na tela</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Desenvolvimento */}
      <Section title="Desenvolvimento" description="Práticas recomendadas para desenvolvedores.">
        <div className="space-y-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Code className="w-6 h-6 text-[hsl(var(--action-primary))]" />
              <h4 className="text-[hsl(var(--text-body))]">Código e Componentes</h4>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-5 h-5 text-[hsl(var(--quarks-orange-600))]" />
                  <h5 className="text-[hsl(var(--text-emphasis))]">Faça</h5>
                </div>
                <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                  <li>• Use variáveis CSS para tokens</li>
                  <li>• Componentes modulares e reutilizáveis</li>
                  <li>• Props bem documentadas</li>
                  <li>• Implementar tratamento de erros</li>
                  <li>• Testes automatizados para componentes</li>
                </ul>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <XCircle className="w-5 h-5 text-red-600" />
                  <h5 className="text-[hsl(var(--text-emphasis))]">Evite</h5>
                </div>
                <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                  <li>• Valores hardcoded de cores/espaços</li>
                  <li>• Componentes monolíticos difíceis de manter</li>
                  <li>• Props sem tipo ou validação</li>
                  <li>• Ignorar casos de erro</li>
                  <li>• Código sem testes</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-6 h-6 text-[hsl(var(--action-primary))]" />
              <h4 className="text-[hsl(var(--text-emphasis))]">Performance</h4>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
                  <h5 className="text-[hsl(var(--text-emphasis))]">Faça</h5>
                </div>
                <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                  <li>• Lazy loading de componentes pesados</li>
                  <li>• Otimize imagens (WebP, tamanhos adequados)</li>
                  <li>• Minimize re-renders desnecessários</li>
                  <li>• Use debounce em inputs de busca</li>
                  <li>• Monitore bundle size</li>
                </ul>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <XCircle className="w-5 h-5 text-red-600" />
                  <h5 className="text-[hsl(var(--text-emphasis))]">Evite</h5>
                </div>
                <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                  <li>• Carregar tudo no bundle inicial</li>
                  <li>• Imagens não otimizadas ou muito grandes</li>
                  <li>• Re-renders em toda a árvore</li>
                  <li>• Requisições em cada keystroke</li>
                  <li>• Importar bibliotecas inteiras</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Acessibilidade */}
      <Section title="Acessibilidade" description="Garantindo experiências inclusivas.">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              <h4 className="text-[hsl(var(--text-emphasis))]">Faça</h4>
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Teste com leitor de tela</li>
              <li>• Garanta navegação por teclado</li>
              <li>• Use HTML semântico</li>
              <li>• Valide contraste de cores</li>
              <li>• Forneça textos alternativos</li>
              <li>• Labels descritivas em formulários</li>
              <li>• Estados de foco visíveis</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <XCircle className="w-5 h-5 text-red-600" />
              <h4 className="text-[hsl(var(--text-emphasis))]">Evite</h4>
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Publicar sem testar acessibilidade</li>
              <li>• Funcionalidades apenas via mouse</li>
              <li>• Divs para tudo</li>
              <li>• Texto com contraste insuficiente</li>
              <li>• Imagens sem alt</li>
              <li>• Inputs sem labels</li>
              <li>• Remover outline de foco</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* UX */}
      <Section title="Experiência do Usuário" description="Criando experiências intuitivas e agradáveis.">
        <div className="space-y-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Princípios Fundamentais</h4>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div>
                <h5 className="text-[hsl(var(--text-emphasis))] mb-3">Feedback e Comunicação</h5>
                <ul className="space-y-2 text-[hsl(var(--text-label))]">
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0">
                    Forneça feedback imediato para ações do usuário
                  </li>
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0">
                    Comunique o estado do sistema claramente
                  </li>
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0">
                    Use loading states em operações assíncronas
                  </li>
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0">
                    Mensagens de erro específicas e úteis
                  </li>
                </ul>
              </div>
              <div>
                <h5 className="text-[hsl(var(--text-emphasis))] mb-3">Prevenção de Erros</h5>
                <ul className="space-y-2 text-[hsl(var(--text-label))]">
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0">
                    Validação em tempo real quando apropriado
                  </li>
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0">
                    Confirmações para ações destrutivas
                  </li>
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0">
                    Desabilite ações não disponíveis
                  </li>
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0">
                    Forneça valores padrão sensatos
                  </li>
                </ul>
              </div>
              <div>
                <h5 className="text-[hsl(var(--text-emphasis))] mb-3">Eficiência de Uso</h5>
                <ul className="space-y-2 text-[hsl(var(--text-label))]">
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0">
                    Minimize cliques necessários
                  </li>
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0">
                    Ofereça atalhos para usuários experientes
                  </li>
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0">
                    Lembre preferências do usuário
                  </li>
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0">
                    Autocomplete quando possível
                  </li>
                </ul>
              </div>
              <div>
                <h5 className="text-[hsl(var(--text-emphasis))] mb-3">Controle do Usuário</h5>
                <ul className="space-y-2 text-[hsl(var(--text-label))]">
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0">
                    Permita desfazer ações importantes
                  </li>
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0">
                    Forneça saídas claras (cancelar, fechar)
                  </li>
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0">
                    Não force decisões sem necessidade
                  </li>
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0">
                    Permita personalização quando relevante
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Responsividade */}
      <Section title="Responsividade" description="Design que funciona em todos os dispositivos.">
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
                <h4 className="text-[hsl(var(--text-emphasis))]">Faça</h4>
              </div>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• Design mobile-first</li>
                <li>• Teste em múltiplos tamanhos de tela</li>
                <li>• Use breakpoints do Design System</li>
                <li>• Áreas de toque adequadas (min 44x44px)</li>
                <li>• Adapte navegação para mobile</li>
                <li>• Considere orientação landscape</li>
              </ul>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-3">
                <XCircle className="w-5 h-5 text-red-600" />
                <h4 className="text-[hsl(var(--text-emphasis))]">Evite</h4>
              </div>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• Design apenas para desktop</li>
                <li>• Testar em um único dispositivo</li>
                <li>• Breakpoints customizados arbitrários</li>
                <li>• Botões muito pequenos no mobile</li>
                <li>• Menus desktop em telas pequenas</li>
                <li>• Assumir sempre portrait</li>
              </ul>
            </div>
          </div>
          <div className="mt-6 border-t border-[hsl(var(--border-default))] pt-6">
            <h5 className="text-[hsl(var(--text-emphasis))] mb-2">Breakpoints oficiais</h5>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Utilize sempre a matriz definida em Fundamentos → Responsividade. Componentes e layouts do DS são calibrados para estes limites.
            </p>
            <div className="flex flex-wrap gap-2">
              {responsiveBreakpoints.map((bp) => (
                <DesignSystemBadge key={bp.id} variant="neutral" size="sm">
                  {bp.token} · {formatBreakpointRange(bp.minWidth, bp.maxWidth)}
                </DesignSystemBadge>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Checklist Final */}
      <Section title="Checklist Geral" description="Antes de considerar uma feature completa.">
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div>
              <h5 className="text-[hsl(var(--text-emphasis))] mb-3">Design e Visual</h5>
              <ul className="space-y-2 text-[hsl(var(--text-label))]">
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Usa tokens do Design System</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Componentes reutilizados quando possível</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Hierarquia visual clara</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Consistente com resto do produto</span>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="text-[hsl(var(--text-emphasis))] mb-3">Funcionalidade</h5>
              <ul className="space-y-2 text-[hsl(var(--text-label))]">
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Funciona em todos os navegadores</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Responsivo em todos os tamanhos</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Performance adequada</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Tratamento de erros implementado</span>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="text-[hsl(var(--text-emphasis))] mb-3">Acessibilidade</h5>
              <ul className="space-y-2 text-[hsl(var(--text-label))]">
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>WCAG 2.1 AA conformidade</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Navegável por teclado</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Testado com leitor de tela</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Contraste adequado</span>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="text-[hsl(var(--text-emphasis))] mb-3">Qualidade</h5>
              <ul className="space-y-2 text-[hsl(var(--text-label))]">
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Código revisado por pares</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Testes automatizados passando</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>Documentação atualizada</span>
                </li>
                <li className="flex items-start gap-2">
                  <input type="checkbox" className="mt-1" />
                  <span>UX testada com usuários</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </DocumentationBlock>
  );
}
