import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { DesignSystemButton } from '../components/DesignSystemButton';
import { DesignSystemCard } from '../components/DesignSystemCard';
import { DesignSystemInput } from '../components/DesignSystemInput';
import { DesignSystemSelect } from '../components/DesignSystemSelect';
import { DesignSystemSlider } from '../components/DesignSystemSlider';
import { DesignSystemBadge } from '../components/DesignSystemBadge';
import { DesignSystemProgressBar } from '../components/DesignSystemProgressBar';
import { DesignSystemStepper, StepperNavigation } from '../components/DesignSystemStepper';
import { toast } from '../components/DesignSystemToast';
import { 
  Zap, 
  DollarSign, 
  TrendingUp, 
  Sun,
  Home,
  MapPin,
  Calculator,
  CheckCircle,
  Download,
  Leaf
} from 'lucide-react';

export function CalculadoraSpecimen() {
  const [currentStep, setCurrentStep] = useState(0);
  const [monthlyBill, setMonthlyBill] = useState('450');
  const [propertyType, setPropertyType] = useState('');
  const [roofArea, setRoofArea] = useState(50);

  const steps = [
    { id: '1', label: 'Consumo', description: 'Sua conta' },
    { id: '2', label: 'Imóvel', description: 'Informações' },
    { id: '3', label: 'Resultado', description: 'Economia' },
  ];

  // Cálculos simulados
  const monthlyBillNum = parseFloat(monthlyBill) || 0;
  const annualCost = monthlyBillNum * 12;
  const savings = monthlyBillNum * 0.95; // 95% economia
  const systemCost = monthlyBillNum * 50; // Estimativa simples
  const paybackYears = Math.round((systemCost / (savings * 12)) * 10) / 10;
  const systemPower = Math.round((monthlyBillNum / 150) * 10) / 10; // kWp estimado
  const panelsNeeded = Math.ceil(systemPower * 2); // ~2 painéis por kWp

  return (
    <DocumentationBlock
      title="Calculadora Solar Specimen"
      technicalName="Solar Calculator Template"
      category="Specimens"
      description="Aplicação interativa de calculadora de economia solar com wizard multi-step e resultados visuais."
    >
      <Section title="Preview Completo">
        <ExampleBlock>
          <div className="bg-[hsl(var(--background-secondary))] -m-6 p-6 min-h-[800px]">
            <div className="max-w-4xl mx-auto">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-gradient-to-br from-[hsl(var(--action-primary))] to-[hsl(var(--action-primary-hover))] mb-4">
                  <Calculator className="w-8 h-8 text-[hsl(var(--text-on-primary))]" />
                </div>
                <h1 className="text-4xl text-[hsl(var(--text-emphasis))] mb-2">Calculadora Solar</h1>
                <p className="text-xl text-[hsl(var(--text-label))]">
                  Descubra quanto você pode economizar com energia solar
                </p>
              </div>

              {/* Main Card */}
              <DesignSystemCard className="shadow-lg">
                <div className="p-8">
                  {/* Stepper */}
                  <DesignSystemStepper steps={steps} currentStep={currentStep} />

                  {/* Step Content */}
                  <div className="mt-8 min-h-[400px]">
                    {/* Step 1: Consumo */}
                    {currentStep === 0 && (
                      <div className="space-y-6">
                        <div className="text-center mb-8">
                          <h2 className="text-2xl text-[hsl(var(--text-emphasis))] mb-2">
                            Quanto você paga de energia?
                          </h2>
                          <p className="text-[hsl(var(--text-label))]">
                            Informe o valor médio da sua conta de luz
                          </p>
                        </div>

                        <div className="max-w-md mx-auto space-y-6">
                          <div>
                            <label className="block text-sm text-[hsl(var(--text-label))] mb-2">
                              Valor da conta mensal
                            </label>
                            <DesignSystemInput
                              type="number"
                              placeholder="450"
                              value={monthlyBill}
                              onChange={(e) => setMonthlyBill(e.target.value)}
                              leftIcon={<DollarSign className="w-4 h-4" />}
                              className="text-2xl text-center"
                            />
                          </div>

                          {monthlyBillNum > 0 && (
                            <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 text-center">
                              <p className="text-sm text-[hsl(var(--text-label))] mb-1">Gasto anual</p>
                              <p className="text-3xl text-[hsl(var(--text-emphasis))] font-semibold">
                                R$ {annualCost.toLocaleString('pt-BR')}
                              </p>
                            </div>
                          )}

                          <DesignSystemSelect
                            options={[
                              { value: 'residential', label: 'Residencial' },
                              { value: 'commercial', label: 'Comercial' },
                              { value: 'industrial', label: 'Industrial' },
                              { value: 'rural', label: 'Rural' },
                            ]}
                            placeholder="Tipo de instalação"
                            value={propertyType}
                            onChange={(e) => setPropertyType(e.target.value)}
                          />
                        </div>
                      </div>
                    )}

                    {/* Step 2: Imóvel */}
                    {currentStep === 1 && (
                      <div className="space-y-6">
                        <div className="text-center mb-8">
                          <h2 className="text-2xl text-[hsl(var(--text-emphasis))] mb-2">
                            Informações do Imóvel
                          </h2>
                          <p className="text-[hsl(var(--text-label))]">
                            Ajude-nos a dimensionar o sistema ideal
                          </p>
                        </div>

                        <div className="max-w-md mx-auto space-y-6">
                          <div>
                            <label className="block text-sm text-[hsl(var(--text-label))] mb-2">
                              Área disponível no telhado (m²)
                            </label>
                            <DesignSystemSlider
                              min={10}
                              max={200}
                              value={roofArea}
                              onChange={setRoofArea}
                              showLabels
                            />
                            <div className="text-center mt-2">
                              <span className="text-2xl text-[hsl(var(--text-emphasis))] font-semibold">
                                {roofArea} m²
                              </span>
                            </div>
                          </div>

                          <DesignSystemInput
                            placeholder="CEP do imóvel"
                            leftIcon={<MapPin className="w-4 h-4" />}
                          />

                          <DesignSystemSelect
                            options={[
                              { value: 'laje', label: 'Laje / Telhado Plano' },
                              { value: 'ceramico', label: 'Telhado Cerâmico' },
                              { value: 'metalico', label: 'Telhado Metálico' },
                              { value: 'fibrocimento', label: 'Fibrocimento' },
                            ]}
                            placeholder="Tipo de telhado"
                          />

                          <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900 rounded-lg p-4">
                            <div className="flex gap-3">
                              <Sun className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                              <div>
                                <p className="text-sm text-blue-900 dark:text-blue-100 font-medium mb-1">
                                  Área suficiente!
                                </p>
                                <p className="text-sm text-blue-700 dark:text-blue-200">
                                  Seu telhado comporta até {Math.floor(roofArea / 2)} painéis solares
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 3: Resultado */}
                    {currentStep === 2 && (
                      <div className="space-y-6">
                        <div className="text-center mb-8">
                          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[hsl(var(--background-secondary))] dark:bg-[hsl(var(--background-secondary))]/20 mb-4">
                            <CheckCircle className="w-8 h-8 text-[hsl(var(--action-primary))]" />
                          </div>
                          <h2 className="text-2xl text-[hsl(var(--text-emphasis))] mb-2">
                            Sua Economia Estimada
                          </h2>
                          <p className="text-[hsl(var(--text-label))]">
                            Veja quanto você vai economizar com energia solar
                          </p>
                        </div>

                        {/* Big Numbers */}
                        <div className="grid md:grid-cols-3 gap-4 mb-8">
                          <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/20 dark:to-green-900/20 rounded-lg">
                            <p className="text-sm text-[hsl(var(--text-emphasis))] dark:text-[hsl(var(--text-label))] mb-1">Economia Mensal</p>
                            <p className="text-4xl text-[hsl(var(--action-primary))] font-bold">R$ {Math.round(savings)}</p>
                          </div>

                          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/20 rounded-lg">
                            <p className="text-sm text-blue-700 dark:text-blue-300 mb-1">Retorno</p>
                            <p className="text-4xl text-blue-600 font-bold">{paybackYears} anos</p>
                          </div>

                          <div className="text-center p-6 bg-gradient-to-br from-[hsl(var(--quarks-orange-50))] to-[hsl(var(--quarks-orange-100))] dark:from-[hsl(var(--action-primary))]/20 dark:to-[hsl(var(--action-primary-hover))]/20 rounded-lg">
                            <p className="text-sm text-orange-700 dark:text-orange-300 mb-1">Potência</p>
                            <p className="text-4xl text-orange-600 font-bold">{systemPower} kWp</p>
                          </div>
                        </div>

                        {/* Sistema Recomendado */}
                        <DesignSystemCard variant="outlined">
                          <div className="p-6">
                            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-4 flex items-center gap-2">
                              <Zap className="w-5 h-5 text-[hsl(var(--action-primary))]" />
                              Sistema Recomendado
                            </h3>

                            <div className="space-y-4">
                              <div className="flex justify-between items-center">
                                <span className="text-[hsl(var(--text-label))]">Painéis Solares</span>
                                <span className="text-[hsl(var(--text-emphasis))] font-semibold">
                                  {panelsNeeded} unidades (450W cada)
                                </span>
                              </div>

                              <div className="flex justify-between items-center">
                                <span className="text-[hsl(var(--text-label))]">Inversor</span>
                                <span className="text-[hsl(var(--text-emphasis))] font-semibold">
                                  {systemPower} kW
                                </span>
                              </div>

                              <div className="flex justify-between items-center">
                                <span className="text-[hsl(var(--text-label))]">Área necessária</span>
                                <span className="text-[hsl(var(--text-emphasis))] font-semibold">
                                  ~{panelsNeeded * 2} m²
                                </span>
                              </div>

                              <div className="pt-4 border-t border-[hsl(var(--border-default))]">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-[hsl(var(--text-label))]">Investimento Total</span>
                                  <span className="text-2xl text-[hsl(var(--text-emphasis))] font-bold">
                                    R$ {systemCost.toLocaleString('pt-BR')}
                                  </span>
                                </div>
                                <p className="text-sm text-[hsl(var(--text-muted))]">
                                  Parcelamento disponível em até 120x
                                </p>
                              </div>
                            </div>
                          </div>
                        </DesignSystemCard>

                        {/* Benefícios */}
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="flex items-start gap-3 p-4 bg-[hsl(var(--background-secondary))] rounded-lg">
                            <div className="w-10 h-10 rounded-lg bg-[hsl(var(--background-secondary))] dark:bg-[hsl(var(--background-secondary))]/20 flex items-center justify-center flex-shrink-0">
                              <DollarSign className="w-5 h-5 text-[hsl(var(--action-primary))]" />
                            </div>
                            <div>
                              <p className="text-[hsl(var(--text-emphasis))] font-medium mb-1">
                                Economia de 25 anos
                              </p>
                              <p className="text-2xl text-[hsl(var(--action-primary))] font-bold">
                                R$ {Math.round(savings * 12 * 25).toLocaleString('pt-BR')}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 p-4 bg-[hsl(var(--background-secondary))] rounded-lg">
                            <div className="w-10 h-10 rounded-lg bg-[hsl(var(--background-secondary))] dark:bg-[hsl(var(--background-secondary))]/20 flex items-center justify-center flex-shrink-0">
                              <Leaf className="w-5 h-5 text-[hsl(var(--action-primary))]" />
                            </div>
                            <div>
                              <p className="text-[hsl(var(--text-emphasis))] font-medium mb-1">
                                CO₂ evitado/ano
                              </p>
                              <p className="text-2xl text-[hsl(var(--action-primary))] font-bold">
                                {Math.round(systemPower * 1.2)} ton
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* CTAs */}
                        <div className="flex gap-3 pt-4">
                          <DesignSystemButton
                            fullWidth
                            leftIcon={<Download className="w-4 h-4" />}
                            onClick={() => toast.success('Proposta enviada por email!')}
                          >
                            Baixar Proposta Detalhada
                          </DesignSystemButton>
                          <DesignSystemButton
                            variant="outline"
                            fullWidth
                            onClick={() => toast.info('Agendamento iniciado')}
                          >
                            Falar com Especialista
                          </DesignSystemButton>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Navigation */}
                  <div className="mt-8">
                    <StepperNavigation
                      currentStep={currentStep}
                      totalSteps={steps.length}
                      onNext={() => setCurrentStep(currentStep + 1)}
                      onPrevious={() => setCurrentStep(currentStep - 1)}
                      onComplete={() => {
                        toast.success('Proposta gerada com sucesso!');
                        setCurrentStep(0);
                      }}
                      completeLabel="Recomeçar"
                      nextLabel={currentStep === 0 ? 'Calcular Economia' : 'Próximo'}
                    />
                  </div>
                </div>
              </DesignSystemCard>

              {/* Trust Badges */}
              <div className="grid md:grid-cols-3 gap-4 mt-8">
                <div className="text-center p-4">
                  <div className="text-3xl text-[hsl(var(--text-emphasis))] font-bold mb-1">1.200+</div>
                  <div className="text-sm text-[hsl(var(--text-label))]">Sistemas Instalados</div>
                </div>
                <div className="text-center p-4">
                  <div className="text-3xl text-[hsl(var(--text-emphasis))] font-bold mb-1">98%</div>
                  <div className="text-sm text-[hsl(var(--text-label))]">Clientes Satisfeitos</div>
                </div>
                <div className="text-center p-4">
                  <div className="text-3xl text-[hsl(var(--text-emphasis))] font-bold mb-1">25 anos</div>
                  <div className="text-sm text-[hsl(var(--text-label))]">Garantia dos Painéis</div>
                </div>
              </div>
            </div>
          </div>
        </ExampleBlock>

        <div className="mt-6 bg-[hsl(var(--background-secondary))] rounded-lg p-4">
          <p className="text-sm text-[hsl(var(--text-label))]">
            <strong>Componentes usados:</strong> Stepper, Input, Select, Slider, Card, Badge, Button, Cálculos em tempo real
          </p>
        </div>
      </Section>

      <Section title="Funcionalidades">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">Step 1: Consumo</h3>
            <ul className="text-sm text-[hsl(var(--text-label))] space-y-1">
              <li>• Input de valor mensal da conta</li>
              <li>• Cálculo automático do gasto anual</li>
              <li>• Seleção do tipo de instalação</li>
              <li>• Validação em tempo real</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">Step 2: Imóvel</h3>
            <ul className="text-sm text-[hsl(var(--text-label))] space-y-1">
              <li>• Slider para área do telhado</li>
              <li>• Input de CEP</li>
              <li>• Select de tipo de telhado</li>
              <li>• Feedback sobre viabilidade</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">Step 3: Resultado</h3>
            <ul className="text-sm text-[hsl(var(--text-label))] space-y-1">
              <li>• Economia mensal estimada</li>
              <li>• Tempo de retorno (ROI)</li>
              <li>• Potência recomendada</li>
              <li>• Detalhes do sistema</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-4">
            <h3 className="text-[hsl(var(--text-emphasis))] font-semibold mb-2">Extras</h3>
            <ul className="text-sm text-[hsl(var(--text-label))] space-y-1">
              <li>• Economia em 25 anos</li>
              <li>• Impacto ambiental (CO₂)</li>
              <li>• Download de proposta</li>
              <li>• Agendamento de consulta</li>
            </ul>
          </div>
        </div>
      </Section>
    </DocumentationBlock>
  );
}




