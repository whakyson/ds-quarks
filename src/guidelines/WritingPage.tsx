import React from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { CheckCircle2, XCircle } from 'lucide-react';

export function WritingPage() {
  return (
    <DocumentationBlock
      title="Guia de Escrita"
      category="Guidelines"
      description="Diretrizes de tom, voz e estilo para criar conteúdo consistente e eficaz em todos os produtos QUARKS +Energia."
    >
      {/* Tom e Voz */}
      <Section title="Tom e Voz" description="Como a QUARKS +Energia se comunica com seus usuários.">
        <div className="space-y-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Nossa Voz</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h5 className="text-[hsl(var(--text-body))] mb-3">Somos:</h5>
                <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                  <li className="pl-4 relative before:content-['✓'] before:absolute before:left-0 before:text-[hsl(var(--quarks-orange-600))]">
                    <strong>Claros:</strong> Comunicação direta e sem jargões desnecessários
                  </li>
                  <li className="pl-4 relative before:content-['✓'] before:absolute before:left-0 before:text-[hsl(var(--quarks-orange-600))]">
                    <strong>Confiáveis:</strong> Honestos e transparentes em nossas mensagens
                  </li>
                  <li className="pl-4 relative before:content-['✓'] before:absolute before:left-0 before:text-[hsl(var(--quarks-orange-600))]">
                    <strong>Acessíveis:</strong> Amigáveis e fáceis de entender
                  </li>
                  <li className="pl-4 relative before:content-['✓'] before:absolute before:left-0 before:text-[hsl(var(--quarks-orange-600))]">
                    <strong>Profissionais:</strong> Respeitosos e competentes
                  </li>
                </ul>
              </div>
              <div>
                <h5 className="text-[hsl(var(--text-body))] mb-3">Não somos:</h5>
                <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                  <li className="pl-4 relative before:content-['✗'] before:absolute before:left-0 before:text-[hsl(var(--quarks-error-500))]">
                    <strong>Informais demais:</strong> Evitamos gírias excessivas
                  </li>
                  <li className="pl-4 relative before:content-['✗'] before:absolute before:left-0 before:text-[hsl(var(--quarks-error-500))]">
                    <strong>Técnicos demais:</strong> Fugimos de termos muito complexos
                  </li>
                  <li className="pl-4 relative before:content-['✗'] before:absolute before:left-0 before:text-[hsl(var(--quarks-error-500))]">
                    <strong>Condescendentes:</strong> Respeitamos a inteligência do usuário
                  </li>
                  <li className="pl-4 relative before:content-['✗'] before:absolute before:left-0 before:text-[hsl(var(--quarks-error-500))]">
                    <strong>Vagos:</strong> Evitamos ambiguidades
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Gramática e Formatação */}
      <Section title="Gramática e Formatação" description="Regras básicas de escrita.">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--quarks-orange-600))]" />
              <h4 className="text-[hsl(var(--text-body))]">Faça</h4>
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use voz ativa: "Você economizou R$ 150"</li>
              <li>• Seja conciso e direto ao ponto</li>
              <li>• Use "você" para se dirigir ao usuário</li>
              <li>• Capitalize títulos e headings</li>
              <li>• Use listas para facilitar escaneamento</li>
              <li>• Inclua calls-to-action claros</li>
              <li>• Revise sempre gramática e ortografia</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <XCircle className="w-5 h-5 text-[hsl(var(--quarks-error-500))]" />
              <h4 className="text-[hsl(var(--text-body))]">Evite</h4>
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Voz passiva: "R$ 150 foram economizados"</li>
              <li>• Parágrafos longos e densos</li>
              <li>• Linguagem impessoal ou corporativa</li>
              <li>• ALL CAPS exceto em acrônimos</li>
              <li>• Blocos de texto sem breaks</li>
              <li>• Ações ambíguas: "Clique aqui"</li>
              <li>• Erros de português</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Microcopy */}
      <Section title="Microcopy" description="Textos de interface e mensagens do sistema.">
        <div className="space-y-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Botões e CTAs</h4>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-[hsl(var(--text-label))] mb-2">✓ Bom:</p>
                <ul className="space-y-1">
                  <li className="text-[hsl(var(--text-emphasis))]">• "Salvar alterações"</li>
                  <li className="text-[hsl(var(--text-emphasis))]">• "Calcular economia"</li>
                  <li className="text-[hsl(var(--text-emphasis))]">• "Ver meu consumo"</li>
                </ul>
              </div>
              <div>
                <p className="text-[hsl(var(--text-label))] mb-2">✗ Evite:</p>
                <ul className="space-y-1">
                  <li className="text-[hsl(var(--text-muted))]">• "OK"</li>
                  <li className="text-[hsl(var(--text-muted))]">• "Enviar"</li>
                  <li className="text-[hsl(var(--text-muted))]">• "Clique aqui"</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-body))] mb-4">Mensagens de Erro</h4>
            <div className="space-y-3 text-sm">
              <div className="p-3 bg-[hsl(var(--quarks-error-50))] border border-[hsl(var(--quarks-error-500))] rounded-md">
                <p className="text-[hsl(var(--text-error))] mb-2"><strong>Bom:</strong></p>
                <p className="text-[hsl(var(--text-error))]">
                  "Email inválido. Por favor, use um formato como exemplo@email.com"
                </p>
              </div>
              <div className="p-3 bg-[hsl(var(--quarks-neutral-100))] border border-[hsl(var(--border-default))] rounded-md opacity-60">
                <p className="text-[hsl(var(--text-body))] mb-2"><strong>Evite:</strong></p>
                <p className="text-[hsl(var(--text-label))]">"Erro 4 02: Campo inválido"</p>
              </div>
            </div>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-body))] mb-4">Mensagens de Sucesso</h4>
            <div className="space-y-3 text-sm">
              <div className="p-3 bg-[hsl(var(--quarks-orange-50))] border border-[hsl(var(--quarks-orange-300))] rounded-md">
                <p className="text-[hsl(var(--quarks-orange-800))] mb-2"><strong>Bom:</strong></p>
                <p className="text-[hsl(var(--quarks-orange-700))]">
                  "Configurações salvas com sucesso! Suas preferências já estão ativas."
                </p>
              </div>
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-md opacity-60">
                <p className="text-gray-800 mb-2">✗ <strong>Evite:</strong></p>
                <p className="text-gray-700">"Sucesso"</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Números e Datas */}
      <Section title="Números, Moeda e Datas" description="Formatação consistente de valores.">
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div>
              <h5 className="text-[hsl(var(--text-emphasis))] mb-3">Moeda</h5>
              <ul className="space-y-2 text-[hsl(var(--text-label))]">
                <li>✓ R$ 1.234,56</li>
                <li>✓ R$ 10 mil</li>
                <li>✗ 1234.56 BRL</li>
                <li>✗ R$ 1,234.56</li>
              </ul>
            </div>
            <div>
              <h5 className="text-[hsl(var(--text-emphasis))] mb-3">Datas</h5>
              <ul className="space-y-2 text-[hsl(var(--text-label))]">
                <li>✓ 15/03/2025</li>
                <li>✓ 15 de março</li>
                <li>✗ 03/15/2025</li>
                <li>✗ Mar 15, 2025</li>
              </ul>
            </div>
            <div>
              <h5 className="text-[hsl(var(--text-emphasis))] mb-3">Números</h5>
              <ul className="space-y-2 text-[hsl(var(--text-label))]">
                <li>✓ 1.234 kWh</li>
                <li>✓ 15,5%</li>
                <li>✗ 1,234.56 kWh</li>
                <li>✗ 15.5 %</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Terminologia QUARKS */}
      <Section title="Terminologia QUARKS" description="Termos específicos e como usá-los.">
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div>
              <h5 className="text-[hsl(var(--text-emphasis))] mb-3">Termos Corretos</h5>
              <ul className="space-y-2 text-[hsl(var(--text-label))]">
                <li>• <strong>QUARKS +Energia</strong> (sempre com +)</li>
                <li>• <strong>Dashboard</strong> (não painel de controle)</li>
                <li>• <strong>Sistema solar fotovoltaico</strong></li>
                <li>• <strong>Geração de energia</strong></li>
                <li>• <strong>Consumo energético</strong></li>
                <li>• <strong>Economia</strong> (não savings)</li>
              </ul>
            </div>
            <div>
              <h5 className="text-[hsl(var(--text-emphasis))] mb-3">Evite</h5>
              <ul className="space-y-2 text-[hsl(var(--text-label))]">
                <li>• "Quarks" sem o +Energia</li>
                <li>• Termos técnicos sem explicação</li>
                <li>• Anglicismos desnecessários</li>
                <li>• Jargão do setor sem contexto</li>
                <li>• Abreviações não padronizadas</li>
                <li>• Inconsistência de termos</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Checklist */}
      <Section title="Checklist de Revisão" description="Verifique antes de publicar.">
        <div className="bg-[hsl(var(--background-secondary))] rounded-md p-6 shadow-sm">
          <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
            <li className="flex items-start gap-2">
              <input type="checkbox" className="mt-1" />
              <span>O texto é claro e direto?</span>
            </li>
            <li className="flex items-start gap-2">
              <input type="checkbox" className="mt-1" />
              <span>Usei voz ativa e linguagem acessível?</span>
            </li>
            <li className="flex items-start gap-2">
              <input type="checkbox" className="mt-1" />
              <span>Os CTAs são específicos e orientados à ação?</span>
            </li>
            <li className="flex items-start gap-2">
              <input type="checkbox" className="mt-1" />
              <span>Gramática e ortografia estão corretas?</span>
            </li>
            <li className="flex items-start gap-2">
              <input type="checkbox" className="mt-1" />
              <span>Números, moedas e datas seguem o padrão?</span>
            </li>
            <li className="flex items-start gap-2">
              <input type="checkbox" className="mt-1" />
              <span>Terminologia QUARKS está consistente?</span>
            </li>
            <li className="flex items-start gap-2">
              <input type="checkbox" className="mt-1" />
              <span>O texto está alinhado com nossa voz e tom?</span>
            </li>
          </ul>
        </div>
      </Section>
    </DocumentationBlock>
  );
}
