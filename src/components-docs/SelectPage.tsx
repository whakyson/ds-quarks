import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemSelect } from '../components/DesignSystemSelect';
import { MapPin, Calendar, CreditCard, Building, CheckCircle2, XCircle } from 'lucide-react';

export function SelectPage() {
  const [country, setCountry] = useState('');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [category, setCategory] = useState('residential');

  const countryOptions = [
    { value: 'br', label: 'Brasil' },
    { value: 'ar', label: 'Argentina' },
    { value: 'us', label: 'Estados Unidos' },
    { value: 'pt', label: 'Portugal' },
  ];

  const stateOptions = [
    { value: 'sp', label: 'São Paulo' },
    { value: 'rj', label: 'Rio de Janeiro' },
    { value: 'mg', label: 'Minas Gerais' },
    { value: 'rs', label: 'Rio Grande do Sul' },
    { value: 'pr', label: 'Paraná' },
  ];

  const cityOptions = [
    { value: 'saopaulo', label: 'São Paulo' },
    { value: 'campinas', label: 'Campinas' },
    { value: 'santos', label: 'Santos' },
    { value: 'sorocaba', label: 'Sorocaba' },
  ];

  const categoryOptions = [
    { value: 'residential', label: 'Residencial' },
    { value: 'commercial', label: 'Comercial' },
    { value: 'industrial', label: 'Industrial' },
    { value: 'rural', label: 'Rural' },
  ];

  return (
    <DocumentationBlock
      title="Select"
      technicalName="Select"
      category="Components"
      description="Menu dropdown para seleção única entre múltiplas opções. Select QUARKS utiliza rounded-lg, cor laranja var(--action-primary) no focus e animações suaves."
    >
      {/* Anatomia */}
      <Section
        title="Anatomia"
        description="Estrutura e elementos que compõem o Select QUARKS."
      >
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-8 shadow-sm">
          <div className="space-y-6">
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemSelect
                  label="Selecione um estado"
                  placeholder="Escolha seu estado"
                  options={stateOptions}
                  value={state}
                  onChange={setState}
                  icon={<MapPin className="w-5 h-5" />}
                />
              </div>
            </ExampleBlock>

            <div className="pt-4">
              <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Características</h4>
              <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
                <li>• <strong>Border-radius:</strong> rounded-md (4px) no trigger e dropdown</li>
                <li>• <strong>Altura:</strong> h-12 (48px) consistente com Input</li>
                <li>• <strong>Focus ring:</strong> ring-2 ring-[hsl(var(--action-primary))]</li>
                <li>• <strong>Ícone:</strong> ChevronDown à direita (rotaciona quando aberto)</li>
                <li>• <strong>Selecionado:</strong> bg-[hsl(var(--action-primary))]/10 com texto laranja</li>
                <li>• <strong>Dropdown:</strong> max-h-60 com scroll automático</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Estados */}
      <Section
        title="Estados"
        description="Estados visuais: default, open, selected, disabled, error."
      >
        <div className="space-y-6">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Default (Vazio)</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemSelect
                  label="País"
                  placeholder="Selecione um país"
                  options={countryOptions}
                  value=""
                  onChange={() => {}}
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Selected (Com Valor)</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemSelect
                  label="País"
                  placeholder="Selecione um país"
                  options={countryOptions}
                  value="br"
                  onChange={() => {}}
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Disabled</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemSelect
                  label="Campo Desabilitado"
                  placeholder="Não editável"
                  options={countryOptions}
                  value="br"
                  disabled
                  onChange={() => {}}
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Com Erro</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemSelect
                  label="Estado *"
                  placeholder="Selecione um estado"
                  options={stateOptions}
                  value=""
                  error="Campo obrigatório"
                  onChange={() => {}}
                />
              </div>
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Com Helper Text</h4>
            <ExampleBlock>
              <div className="w-full max-w-md">
                <DesignSystemSelect
                  label="Categoria de Instalação"
                  placeholder="Escolha a categoria"
                  options={categoryOptions}
                  value=""
                  helperText="Escolha o tipo de instalação solar"
                  onChange={() => {}}
                />
              </div>
            </ExampleBlock>
          </div>
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { DesignSystemSelect } from './components/DesignSystemSelect';
import { useState } from 'react';

const [value, setValue] = useState('');

const options = [
  { value: 'option1', label: 'Opção 1' },
  { value: 'option2', label: 'Opção 2' },
];

// Default
<DesignSystemSelect 
  label="Campo" 
  options={options}
  value={value}
  onChange={setValue}
/>

// Com erro
<DesignSystemSelect 
  label="Campo *" 
  options={options}
  error="Campo obrigatório"
  value=""
/>

// Disabled
<DesignSystemSelect 
  label="Campo" 
  options={options}
  disabled 
/>`}
          />
        </div>
      </Section>

      {/* Com Ícone */}
      <Section
        title="Select com Ícone"
        description="Ícones à esquerda para melhorar a compreensão."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <DesignSystemSelect
            label="Localização"
            placeholder="Selecione um estado"
            options={stateOptions}
            icon={<MapPin className="w-5 h-5" />}
            onChange={() => {}}
          />

          <DesignSystemSelect
            label="Mês de Instalação"
            placeholder="Escolha o mês"
            options={[
              { value: 'jan', label: 'Janeiro' },
              { value: 'fev', label: 'Fevereiro' },
              { value: 'mar', label: 'Março' },
            ]}
            icon={<Calendar className="w-5 h-5" />}
            onChange={() => {}}
          />

          <DesignSystemSelect
            label="Tipo de Imóvel"
            placeholder="Selecione o tipo"
            options={categoryOptions}
            icon={<Building className="w-5 h-5" />}
            onChange={() => {}}
          />

          <DesignSystemSelect
            label="Forma de Pagamento"
            placeholder="Escolha a forma"
            options={[
              { value: 'credit', label: 'Cartão de Crédito' },
              { value: 'debit', label: 'Cartão de Débito' },
              { value: 'pix', label: 'PIX' },
            ]}
            icon={<CreditCard className="w-5 h-5" />}
            onChange={() => {}}
          />
        </div>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`import { MapPin } from 'lucide-react';

<DesignSystemSelect
  label="Localização"
  options={options}
  icon={<MapPin className="w-5 h-5" />}
  value={value}
  onChange={setValue}
/>`}
          />
        </div>
      </Section>

      {/* Full Width */}
      <Section
        title="Largura Completa"
        description="Select que ocupa 100% da largura do container."
      >
        <ExampleBlock>
          <div className="space-y-4">
            <DesignSystemSelect
              label="País"
              placeholder="Selecione um país"
              options={countryOptions}
              fullWidth
              onChange={() => {}}
            />
            <DesignSystemSelect
              label="Estado"
              placeholder="Selecione um estado"
              options={stateOptions}
              fullWidth
              onChange={() => {}}
            />
            <DesignSystemSelect
              label="Cidade"
              placeholder="Selecione uma cidade"
              options={cityOptions}
              fullWidth
              onChange={() => {}}
            />
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`<DesignSystemSelect
  label="País"
  options={options}
  fullWidth
  value={value}
  onChange={setValue}
/>`}
          />
        </div>
      </Section>

      {/* Exemplo: Formulário de Endereço */}
      <Section
        title="Exemplo: Formulário de Endereço"
        description="Múltiplos selects em cascata."
      >
        <ExampleBlock>
          <div className="w-full max-w-2xl bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-8">
            <h3 className="text-[hsl(var(--text-emphasis))] mb-6">Endereço de Instalação</h3>
            
            <div className="space-y-4">
              <DesignSystemSelect
                label="País *"
                placeholder="Selecione um país"
                options={countryOptions}
                value={country}
                onChange={setCountry}
                icon={<MapPin className="w-5 h-5" />}
                fullWidth
              />

              <div className="grid md:grid-cols-2 gap-4">
                <DesignSystemSelect
                  label="Estado *"
                  placeholder="Selecione um estado"
                  options={stateOptions}
                  value={state}
                  onChange={setState}
                  disabled={!country}
                  helperText={!country ? "Selecione um país primeiro" : undefined}
                  fullWidth
                />

                <DesignSystemSelect
                  label="Cidade *"
                  placeholder="Selecione uma cidade"
                  options={cityOptions}
                  value={city}
                  onChange={setCity}
                  disabled={!state}
                  helperText={!state ? "Selecione um estado primeiro" : undefined}
                  fullWidth
                />
              </div>

              <DesignSystemSelect
                label="Tipo de Instalação *"
                placeholder="Escolha o tipo"
                options={categoryOptions}
                value={category}
                onChange={setCategory}
                icon={<Building className="w-5 h-5" />}
                fullWidth
              />
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Exemplo: Filtros */}
      <Section
        title="Exemplo: Barra de Filtros"
        description="Selects compactos para filtragem."
      >
        <ExampleBlock>
          <div className="bg-[hsl(var(--background-primary))] rounded-lg border border-[hsl(var(--border-default))] p-6">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-4">Filtrar Produtos</h4>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <DesignSystemSelect
                placeholder="Categoria"
                options={categoryOptions}
                onChange={() => {}}
              />

              <DesignSystemSelect
                placeholder="Estado"
                options={stateOptions}
                onChange={() => {}}
              />

              <DesignSystemSelect
                placeholder="Ordenar por"
                options={[
                  { value: 'price-asc', label: 'Menor Preço' },
                  { value: 'price-desc', label: 'Maior Preço' },
                  { value: 'name', label: 'Nome A-Z' },
                ]}
                onChange={() => {}}
              />

              <DesignSystemSelect
                placeholder="Mostrar"
                options={[
                  { value: '10', label: '10 itens' },
                  { value: '25', label: '25 itens' },
                  { value: '50', label: '50 itens' },
                ]}
                onChange={() => {}}
              />
            </div>
          </div>
        </ExampleBlock>
      </Section>

      {/* Opções Desabilitadas */}
      <Section
        title="Opções Individuais Desabilitadas"
        description="Desabilitar opções específicas dentro do select."
      >
        <ExampleBlock>
          <div className="w-full max-w-md">
            <DesignSystemSelect
              label="Plano de Energia"
              placeholder="Escolha seu plano"
              options={[
                { value: 'basic', label: 'Básico - R$ 99/mês' },
                { value: 'pro', label: 'Profissional - R$ 299/mês' },
                { value: 'enterprise', label: 'Empresarial - Indisponível', disabled: true },
                { value: 'custom', label: 'Customizado - Em breve', disabled: true },
              ]}
              helperText="Algumas opções estão temporariamente indisponíveis"
              onChange={() => {}}
            />
          </div>
        </ExampleBlock>

        <div className="mt-6">
          <CodeSnippet
            language="tsx"
            code={`const options = [
  { value: 'option1', label: 'Disponível' },
  { value: 'option2', label: 'Indisponível', disabled: true },
];

<DesignSystemSelect options={options} />`}
          />
        </div>
      </Section>

      {/* Diretrizes */}
      <Section
        title="Diretrizes de Uso"
        description="Boas práticas para uso do Select QUARKS."
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[hsl(var(--action-primary))]" />
              Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Use para listas com mais de 7 opções</li>
              <li>• Adicione labels descritivos</li>
              <li>• Use placeholder como orientação</li>
              <li>• Agrupe selects relacionados</li>
              <li>• Use helperText para contexto adicional</li>
              <li>• Mantenha rounded-lg consistente</li>
              <li>• Use ícones quando melhorar compreensão</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <div className="font-medium text-[hsl(var(--text-emphasis))] mb-3 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Não Faça
            </div>
            <ul className="space-y-2 text-sm text-[hsl(var(--text-label))]">
              <li>• Não use para poucas opções (2-5, use Radio)</li>
              <li>• Não omita labels (use placeholder só como hint)</li>
              <li>• Não use placeholder como label</li>
              <li>• Não altere border-radius (mantenha rounded-lg)</li>
              <li>• Não crie listas excessivamente longas sem busca</li>
              <li>• Não use para seleção múltipla</li>
              <li>• Não misture tamanhos de fonte</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Select vs Radio */}
      <Section
        title="Select vs Radio vs Checkbox"
        description="Quando usar cada componente de seleção."
      >
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Select</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Seleção única, muitas opções ({'>'}7)
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>✓ Países (195 opções)</li>
              <li>✓ Estados/Cidades</li>
              <li>✓ Categorias extensas</li>
              <li>✓ Faixas de valores</li>
              <li>✓ Ordenação/Filtros</li>
            </ul>
            <div className="mt-4 pt-4 border-t border-[hsl(var(--border-default))]">
              <p className="text-xs text-[hsl(var(--text-muted))]">
                <strong>Economia de espaço</strong> - Opções ocultas até clicar
              </p>
            </div>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Radio</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Seleção única, poucas opções (2-7)
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>✓ Planos (3-4 opções)</li>
              <li>✓ Métodos de pagamento</li>
              <li>✓ Tamanhos (P/M/G)</li>
              <li>✓ Sim/Não/Talvez</li>
              <li>✓ Prioridades</li>
            </ul>
            <div className="mt-4 pt-4 border-t border-[hsl(var(--border-default))]">
              <p className="text-xs text-[hsl(var(--text-muted))]">
                <strong>Visibilidade total</strong> - Todas as opções visíveis
              </p>
            </div>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 shadow-sm">
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Checkbox</h4>
            <p className="text-sm text-[hsl(var(--text-label))] mb-4">
              Seleção múltipla e independente
            </p>
            <ul className="space-y-1 text-xs text-[hsl(var(--text-muted))]">
              <li>✓ Filtros de busca</li>
              <li>✓ Preferências múltiplas</li>
              <li>✓ Recursos opcionais</li>
              <li>✓ Aceitar termos</li>
              <li>✓ Tags/Categorias</li>
            </ul>
            <div className="mt-4 pt-4 border-t border-[hsl(var(--border-default))]">
              <p className="text-xs text-[hsl(var(--text-muted))]">
                <strong>Múltipla escolha</strong> - Não é mutuamente exclusivo
              </p>
            </div>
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
                <strong className="text-[hsl(var(--text-emphasis))]">Labels semânticos:</strong> Todo select possui label associado
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Focus visível:</strong> Ring laranja var(--action-primary) bem definido
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Navegação por teclado:</strong> Setas, Enter, Escape funcionam
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Overlay click-outside:</strong> Fecha ao clicar fora
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[hsl(var(--action-primary))] mt-0.5">✓</span>
              <div>
                <strong className="text-[hsl(var(--text-emphasis))]">Disabled state:</strong> Visual claro e cursor not-allowed
              </div>
            </li>
          </ul>
        </div>
      </Section>

      {/* API Props */}
      <Section
        title="API / Props"
        description="Propriedades disponíveis para o DesignSystemSelect."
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
                <td className="px-6 py-4"><code className="text-xs">options</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">array</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Array de opções (obrigatório)</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">value</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Valor selecionado</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">onChange</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">function</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Callback (value)</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">placeholder</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">Selecione...</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Texto quando vazio</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">label</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Label do select</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">error</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Mensagem de erro</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">helperText</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">string</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Texto de ajuda</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">disabled</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">false</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Desabilita o select</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">fullWidth</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">boolean</td>
                <td className="px-6 py-4"><code className="text-xs">false</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Largura 100%</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code className="text-xs">icon</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">ReactNode</td>
                <td className="px-6 py-4"><code className="text-xs">-</code></td>
                <td className="px-6 py-4 text-sm text-[hsl(var(--text-label))]">Ícone opcional (Lucide)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6">
          <h4 className="text-[hsl(var(--text-emphasis))] mb-3">SelectOption Interface</h4>
          <CodeSnippet
            language="tsx"
            code={`interface SelectOption {
  value: string;      // Valor único
  label: string;      // Label da opção
  disabled?: boolean; // Desabilitar esta opção (opcional)
}`}
          />
        </div>
      </Section>
    </DocumentationBlock>
  );
}


