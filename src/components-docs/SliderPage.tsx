import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemSlider } from '../components/DesignSystemSlider';

export function SliderPage() {
  const [volume, setVolume] = useState(50);
  const [brightness, setBrightness] = useState(75);
  const [price, setPrice] = useState(5000);
  const [power, setPower] = useState(10);
  const [temperature, setTemperature] = useState(22);

  return (
    <DocumentationBlock
      title="Slider"
      technicalName="Slider"
      category="Components"
      description="Controle deslizante para seleção de valores numéricos em um intervalo. Sliders QUARKS utilizam rounded-full, cor laranja var(--action-primary) e interação suave."
    >
      {/* Anatomia */}
      <Section
        title="Anatomia"
        description="Estrutura e elementos que compõem o Slider QUARKS."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-8 shadow-sm">
          <div className="space-y-6">
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemSlider
                  label="Volume"
                  value={volume}
                  onChange={setVolume}
                  unit="%"
                />
              </div>
            </ExampleBlock>

            <div className="pt-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Track:</strong> rounded-full, altura h-2, bg-secondary</li>
                <li>• <strong>Progress:</strong> Preenchimento laranja var(--action-primary)</li>
                <li>• <strong>Thumb:</strong> Círculo branco com borda laranja (w-5 h-5)</li>
                <li>• <strong>Hover:</strong> Thumb aumenta (scale-110)</li>
                <li>• <strong>Dragging:</strong> Thumb maior com ring var(--action-primary)/30</li>
                <li>• <strong>Cursor:</strong> grab (idle), grabbing (dragging)</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Estados */}
      <Section
        title="Estados"
        description="Estados visuais: default, hover, dragging, disabled."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Default</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemSlider
                  label="Brilho"
                  value={brightness}
                  onChange={setBrightness}
                  unit="%"
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Disabled</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemSlider
                  label="Bloqueado"
                  value={50}
                  disabled
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Com Helper Text</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemSlider
                  label="Temperatura"
                  value={temperature}
                  onChange={setTemperature}
                  min={16}
                  max={30}
                  unit="°C"
                  helperText="Ajuste a temperatura desejada"
                />
              </div>
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { DesignSystemSlider } from './components/DesignSystemSlider';
import { useState } from 'react';

const [value, setValue] = useState(50);

<DesignSystemSlider
  label="Volume"
  value={value}
  onChange={setValue}
  unit="%"
/>

// Disabled
<DesignSystemSlider
  label="Bloqueado"
  value={50}
  disabled
/>`}
          />
        </div>
      </Section>

      {/* Min/Max/Step */}
      <Section
        title="Intervalos e Incrementos"
        description="Configuração de valores mínimo, máximo e incremento."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Faixa de Preço</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemSlider
                  label="Investimento"
                  value={price}
                  onChange={setPrice}
                  min={1000}
                  max={50000}
                  step={500}
                  unit=" kWh"
                  showValue
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Potência (kWp)</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemSlider
                  label="Potência do Sistema"
                  value={power}
                  onChange={setPower}
                  min={0}
                  max={20}
                  step={0.5}
                  unit=" kWp"
                  helperText="Escolha a potência ideal para sua instalação"
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Percentual (0-100)</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemSlider
                  label="Economia Estimada"
                  value={85}
                  onChange={() => {}}
                  min={0}
                  max={100}
                  step={5}
                  unit="%"
                />
              </div>
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`// Faixa personalizada
<DesignSystemSlider
  label="Investimento"
  value={value}
  onChange={setValue}
  min={1000}
  max={50000}
  step={500}
  unit=" kWh"
/>

// Valores decimais
<DesignSystemSlider
  min={0}
  max={20}
  step={0.5}
  unit=" kWp"
/>`}
          />
        </div>
      </Section>

      {/* Com Marks */}
      <Section
        title="Marcadores (Marks)"
        description="Adicione marcadores visuais em valores específicos."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Planos de Energia</h4>
            <ExampleBlock>
              <div className="w-full max-w-2xl">
                <DesignSystemSlider
                  label="Potência do Sistema Solar"
                  value={power}
                  onChange={setPower}
                  min={0}
                  max={20}
                  step={1}
                  unit=" kWp"
                  marks={[
                    { value: 0, label: '0 kWp' },
                    { value: 5, label: 'Residencial' },
                    { value: 10, label: 'Comercial' },
                    { value: 15, label: 'Industrial' },
                    { value: 20, label: '20 kWp' },
                  ]}
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Faixa de Temperatura</h4>
            <ExampleBlock>
              <div className="w-full max-w-2xl">
                <DesignSystemSlider
                  label="Temperatura Ambiente"
                  value={temperature}
                  onChange={setTemperature}
                  min={16}
                  max={30}
                  unit="°C"
                  marks={[
                    { value: 16, label: 'Frio' },
                    { value: 23, label: 'Ideal' },
                    { value: 30, label: 'Quente' },
                  ]}
                />
              </div>
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemSlider
  label="Potência"
  value={value}
  onChange={setValue}
  min={0}
  max={20}
  marks={[
    { value: 0, label: '0 kWp' },
    { value: 5, label: 'Residencial' },
    { value: 10, label: 'Comercial' },
    { value: 20, label: '20 kWp' },
  ]}
/>`}
          />
        </div>
      </Section>

      {/* Sem Label/Value */}
      <Section
        title="Variações de Display"
        description="Controle a exibição de label e valor."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Com Label e Valor</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemSlider
                  label="Volume"
                  value={volume}
                  onChange={setVolume}
                  showValue
                  unit="%"
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Sem Valor Exibido</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemSlider
                  label="Brilho"
                  value={brightness}
                  onChange={setBrightness}
                  showValue={false}
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Apenas Slider (Sem Label)</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemSlider
                  value={50}
                  onChange={() => {}}
                  showValue={false}
                />
              </div>
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`// Com label e valor
<DesignSystemSlider label="Volume" value={value} showValue />

// Sem valor exibido
<DesignSystemSlider label="Brilho" value={value} showValue={false} />

// Apenas slider
<DesignSystemSlider value={value} showValue={false} />`}
          />
        </div>
      </Section>

      {/* Exemplo: Configurações */}
      <Section
        title="Exemplo: Painel de Configurações"
        description="Múltiplos sliders para ajustes do sistema."
      >
        <ExampleBlock>
          <div className="w-full max-w-2xl bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-8">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-6">Configurações do Sistema</h3>
            
            <div className="space-y-8">
              <DesignSystemSlider
                label="Volume de Notificações"
                value={volume}
                onChange={setVolume}
                min={0}
                max={100}
                step={5}
                unit="%"
                helperText="Ajuste o volume dos alertas sonoros"
              />

              <DesignSystemSlider
                label="Brilho da Tela"
                value={brightness}
                onChange={setBrightness}
                min={0}
                max={100}
                step={5}
                unit="%"
                helperText="Controle o brilho da interface"
              />

              <DesignSystemSlider
                label="Intervalo de Atualização"
                value={30}
                onChange={() => {}}
                min={10}
                max={120}
                step={10}
                unit="s"
                helperText="Frequência de atualização dos dados"
                marks={[
                  { value: 10, label: '10s' },
                  { value: 30, label: '30s' },
                  { value: 60, label: '1min' },
                  { value: 120, label: '2min' },
                ]}
              />
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Exemplo: Calculadora */}
      <Section
        title="Exemplo: Calculadora de Investimento"
        description="Slider para simular valores de investimento."
      >
        <ExampleBlock>
          <div className="w-full max-w-2xl bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-8">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-2">Simule seu Sistema Solar</h3>
            <p className="text-[hsl(var(--text-label))] mb-8 text-sm">
              Ajuste a potência para ver o investimento estimado
            </p>
            
            <DesignSystemSlider
              label="Potência do Sistema"
              value={power}
              onChange={setPower}
              min={3}
              max={20}
              step={0.5}
              unit=" kWp"
              marks={[
                { value: 3, label: 'Mínimo' },
                { value: 5, label: 'Residencial' },
                { value: 10, label: 'Comercial' },
                { value: 15, label: 'Industrial' },
                { value: 20, label: 'Máximo' },
              ]}
            />

            <div className="mt-8 p-6 bg-[hsl(var(--background-secondary))] rounded-lg">
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="text-[hsl(var(--text-muted))] text-xs mb-1">Investimento</div>
                  <div className="text-[hsl(var(--text-emphasis))] text-2xl">
                    R$ {(power * 4500).toLocaleString('pt-BR')}
                  </div>
                </div>
                <div>
                  <div className="text-[hsl(var(--text-muted))] text-xs mb-1">Economia Mensal</div>
                  <div className="text-[hsl(var(--action-primary))] text-2xl">
                    R$ {(power * 150).toLocaleString('pt-BR')}
                  </div>
                </div>
                <div>
                  <div className="text-[hsl(var(--text-muted))] text-xs mb-1">Payback</div>
                  <div className="text-[hsl(var(--text-emphasis))] text-2xl">
                    {Math.round((power * 4500) / (power * 150))} meses
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para uso do Slider QUARKS."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <span className="text-2xl">✅</span>
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use para ajustes de valores numéricos</li>
              <li>• Adicione labels claros</li>
              <li>• Mostre o valor atual (showValue)</li>
              <li>• Use marks para guiar o usuário</li>
              <li>• Defina min/max/step apropriados</li>
              <li>• Adicione unidades (%, °C, kWh)</li>
              <li>• Use helperText para contexto</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <span className="text-2xl">❌</span>
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não use para valores discretos ({`<`}5 opções, use Radio)</li>
              <li>• Não omita min/max quando relevante</li>
              <li>• Não use steps muito pequenos</li>
              <li>• Não altere o visual padrão (rounded-full)</li>
              <li>• Não use para seleção on/off (use Switch)</li>
              <li>• Não sobrecarregue com muitos marks</li>
              <li>• Não esqueça a acessibilidade mobile</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Slider vs Input */}
      <Section
        title="Slider vs Input Numérico"
        description="Quando usar cada componente."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Use Slider quando:</h4>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• O valor está em um <strong>intervalo conhecido</strong></li>
              <li>• A <strong>precisão exata não é crítica</strong></li>
              <li>• Quer <strong>feedback visual imediato</strong></li>
              <li>• Ajustes de <strong>configurações</strong> (volume, brilho)</li>
              <li>• <strong>Filtros de faixa</strong> (preço, idade)</li>
              <li><strong>Exemplo:</strong> Volume (0-100%), Temperatura (16-30°C)</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Use Input Numérico quando:</h4>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Precisa de <strong>valor exato</strong></li>
              <li>• O intervalo é <strong>muito grande</strong></li>
              <li>• Entrada de <strong>dados específicos</strong></li>
              <li>• Formulários com <strong>valores variados</strong></li>
              <li>• Precisa de <strong>validação complexa</strong></li>
              <li><strong>Exemplo:</strong> CPF, CEP, Quantidade, Valor monetário</li>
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
                <strong className="text-[hsl(var(--text-emphasis))]">Touch-friendly:</strong> Área de toque grande (thumb 20x20px)
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Visual feedback:</strong> Scale e ring no dragging
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Cursor apropriado:</strong> grab/grabbing para melhor UX
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Disabled state:</strong> Cursor not-allowed e opacity 50%
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Suporte mouse e touch:</strong> Funciona em todos os dispositivos
              </div>
            </li>
          </ul>
        </div>
      </Section>

      {/* API Props */}
      <Section
        title="API / Props"
        description="Propriedades disponíveis para o DesignSystemSlider."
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
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Label do slider</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">value</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">number</td>
                <td className="px-6 py-4"><code className="text-xs">50</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Valor atual</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">min</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">number</td>
                <td className="px-6 py-4"><code className="text-xs">0</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Valor mínimo</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">max</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">number</td>
                <td className="px-6 py-4"><code className="text-xs">100</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Valor máximo</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">step</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">number</td>
                <td className="px-6 py-4"><code className="text-xs">1</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Incremento</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">onChange</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">function</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Callback (value)</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">disabled</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">false</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Desabilita slider</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">showValue</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">true</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Exibe valor atual</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">unit</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">""</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Unidade (%, °C, kWh)</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">helperText</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Texto de ajuda</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">marks</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">array</td>
                <td className="px-6 py-4"><code className="text-xs">[]</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Marcadores visuais</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Mark Interface</h4>
          <CodeSnippet
            language="tsx"
            code={`interface Mark {
  value: number;  // Posição do mark
  label: string;  // Label exibido
}`}
          />
        </div>
      </Section>
    </DocumentationBlock>
  );
}

