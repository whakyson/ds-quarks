import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { DesignSystemInput } from '../components/DesignSystemInput';
import { DesignSystemButton } from '../components/DesignSystemButton';
import { DesignSystemCheckbox } from '../components/DesignSystemCheckbox';
import { DesignSystemSelect } from '../components/DesignSystemSelect';
import { DesignSystemTextarea } from '../components/DesignSystemTextarea';
import { DesignSystemCard } from '../components/DesignSystemCard';
import { DesignSystemStepper, StepperNavigation } from '../components/DesignSystemStepper';
import { toast } from '../components/DesignSystemToast';
import { Mail, Lock, User, Phone, MapPin, Building, FileText, Square, CheckCircle } from 'lucide-react';

export function PatternsFormsPage() {
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Login realizado com sucesso!');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Cadastro realizado com sucesso!');
  };

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Mensagem enviada com sucesso!');
  };

  const wizardSteps = [
    { id: '1', label: 'Dados Pessoais', description: 'Informações básicas' },
    { id: '2', label: 'Endereço', description: 'Localização' },
    { id: '3', label: 'Confirmação', description: 'Revisar dados' },
  ];

  return (
    <DocumentationBlock
      title="Forms Patterns"
      technicalName="Padrões de Formulários"
      category="Patterns"
      description="Padrões completos de formulários usando componentes QUARKS. Inclui Login, Cadastro, Contato e Wizards multi-step."
    >
      <Section title="Login Form">
        <ExampleBlock>
          <DesignSystemCard className="max-w-md mx-auto">
            <div className="p-8 space-y-6">
              <div>
                <h2 className="text-h4 mb-2">Bem-vindo de volta</h2>
                <p className="text-body-sm text-[hsl(var(--text-label))]">
                  Entre com suas credenciais para acessar sua conta
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <DesignSystemInput
                  type="email"
                  placeholder="seu@email.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  leftIcon={<Mail className="w-4 h-4" />}
                  required
                />

                <DesignSystemInput
                  type="password"
                  placeholder="Sua senha"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  leftIcon={<Lock className="w-4 h-4" />}
                  required
                />

                <div className="flex items-center justify-between text-body-sm">
                  <DesignSystemCheckbox
                    label="Lembrar-me"
                    checked={rememberMe}
                    onChange={setRememberMe}
                  />
                  <button
                    type="button"
                    className="text-[hsl(var(--action-primary))] hover:underline"
                    onClick={() => toast.info('Recuperação de senha')}
                  >
                    Esqueceu a senha?
                  </button>
                </div>

                <DesignSystemButton type="submit" fullWidth>
                  Entrar
                </DesignSystemButton>

                <div className="text-center text-body-sm text-[hsl(var(--text-label))] space-x-1">
                  Não tem uma conta?{' '}
                  <button
                    type="button"
                    className="text-[hsl(var(--action-primary))] hover:underline"
                    onClick={() => toast.info('Ir para cadastro')}
                  >
                    Cadastre-se
                  </button>
                </div>
              </form>
            </div>
          </DesignSystemCard>
        </ExampleBlock>

        <div className="mt-6 bg-[hsl(var(--background-secondary))] rounded-lg p-4">
          <p className="text-body-sm text-[hsl(var(--text-label))]">
            <strong>Componentes:</strong> Card, Input (email/password + icons), Checkbox, Button (fullWidth)
          </p>
        </div>
      </Section>

      <Section title="Registration Form">
        <ExampleBlock>
          <DesignSystemCard className="max-w-2xl mx-auto">
            <div className="p-8">
              <h2 className="text-h4 mb-2">Criar Conta</h2>
              <p className="text-body-sm text-[hsl(var(--text-label))] mb-6">
                Preencha os dados abaixo para criar sua conta QUARKS
              </p>

              <form onSubmit={handleRegister} className="space-y-6">
                {/* Dados Pessoais */}
                <div>
                  <h3 className="text-body-sm font-semibold mb-3">
                    Dados Pessoais
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <DesignSystemInput
                      placeholder="Nome completo"
                      leftIcon={<User className="w-4 h-4" />}
                      required
                    />
                    <DesignSystemInput
                      type="email"
                      placeholder="Email"
                      leftIcon={<Mail className="w-4 h-4" />}
                      required
                    />
                    <DesignSystemInput
                      type="tel"
                      placeholder="Telefone"
                      leftIcon={<Phone className="w-4 h-4" />}
                      required
                    />
                    <DesignSystemSelect
                      options={[
                        { value: 'residencial', label: 'Residencial' },
                        { value: 'comercial', label: 'Comercial' },
                        { value: 'industrial', label: 'Industrial' },
                      ]}
                      placeholder="Tipo de cliente"
                    />
                  </div>
                </div>

                {/* Endereço */}
                <div>
                  <h3 className="text-body-sm font-semibold mb-3">
                    Endereço
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <DesignSystemInput
                      placeholder="CEP"
                      leftIcon={<MapPin className="w-4 h-4" />}
                      className="md:col-span-1"
                    />
                    <DesignSystemInput
                      placeholder="Cidade"
                      leftIcon={<Building className="w-4 h-4" />}
                    />
                    <DesignSystemInput
                      placeholder="Rua"
                      className="md:col-span-2"
                    />
                    <DesignSystemInput placeholder="Número" />
                    <DesignSystemInput placeholder="Complemento" />
                  </div>
                </div>

                {/* Senha */}
                <div>
                  <h3 className="text-body-sm font-semibold mb-3">Segurança</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <DesignSystemInput
                      type="password"
                      placeholder="Senha"
                      leftIcon={<Lock className="w-4 h-4" />}
                      required
                    />
                    <DesignSystemInput
                      type="password"
                      placeholder="Confirmar senha"
                      leftIcon={<Lock className="w-4 h-4" />}
                      required
                    />
                  </div>
                </div>

                {/* Terms */}
                <DesignSystemCheckbox
                  label="Aceito os termos de uso e política de privacidade"
                  required
                />

                <div className="flex gap-3">
                  <DesignSystemButton variant="outline" fullWidth>
                    Cancelar
                  </DesignSystemButton>
                  <DesignSystemButton type="submit" fullWidth>
                    Criar Conta
                  </DesignSystemButton>
                </div>
              </form>
            </div>
          </DesignSystemCard>
        </ExampleBlock>

        <div className="mt-6 bg-[hsl(var(--background-secondary))] rounded-lg p-4">
          <p className="text-body-sm text-[hsl(var(--text-label))]">
            <strong>Componentes:</strong> Card, Input (múltiplos tipos + icons), Select, Checkbox, Button (outline + primary)
          </p>
        </div>
      </Section>

      <Section title="Contact Form">
        <ExampleBlock>
          <DesignSystemCard className="max-w-lg mx-auto">
            <div className="p-8">
              <h2 className="text-h4 mb-2">Fale Conosco</h2>
              <p className="text-body-sm text-[hsl(var(--text-label))] mb-6">
                Envie sua mensagem e retornaremos em breve
              </p>

              <form onSubmit={handleContact} className="space-y-4">
                <DesignSystemInput
                  placeholder="Seu nome"
                  leftIcon={<User className="w-4 h-4" />}
                  required
                />

                <DesignSystemInput
                  type="email"
                  placeholder="Seu email"
                  leftIcon={<Mail className="w-4 h-4" />}
                  required
                />

                <DesignSystemSelect
                  options={[
                    { value: 'orcamento', label: 'Solicitar Orçamento' },
                    { value: 'duvida', label: 'Dúvida Técnica' },
                    { value: 'suporte', label: 'Suporte' },
                    { value: 'outro', label: 'Outro Assunto' },
                  ]}
                  placeholder="Assunto"
                  required
                />

                <DesignSystemTextarea
                  placeholder="Escreva sua mensagem aqui..."
                  rows={5}
                  required
                />

                <DesignSystemButton type="submit" fullWidth leftIcon={<Mail className="w-4 h-4" />}>
                  Enviar Mensagem
                </DesignSystemButton>
              </form>
            </div>
          </DesignSystemCard>
        </ExampleBlock>
      </Section>

      <Section title="Multi-Step Wizard">
        <ExampleBlock>
          <DesignSystemCard className="max-w-2xl mx-auto">
            <div className="p-8">
              <h2 className="text-h4 mb-6">Cadastro de Projeto Solar</h2>

              <DesignSystemStepper
                steps={wizardSteps}
                currentStep={currentStep}
              />

              <div className="mt-8 min-h-[300px]">
                {currentStep === 0 && (
                  <div className="space-y-4">
                    <h3 className="text-body-sm font-semibold">Dados Pessoais</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <DesignSystemInput placeholder="Nome completo" leftIcon={<User className="w-4 h-4" />} />
                      <DesignSystemInput type="email" placeholder="Email" leftIcon={<Mail className="w-4 h-4" />} />
                      <DesignSystemInput type="tel" placeholder="Telefone" leftIcon={<Phone className="w-4 h-4" />} />
                      <DesignSystemInput placeholder="CPF/CNPJ" leftIcon={<FileText className="w-4 h-4" />} />
                    </div>
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="space-y-4">
                    <h3 className="text-body-sm font-semibold">Endereço do Projeto</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <DesignSystemInput placeholder="CEP" leftIcon={<MapPin className="w-4 h-4" />} />
                      <DesignSystemInput placeholder="Cidade" leftIcon={<Building className="w-4 h-4" />} />
                      <DesignSystemInput placeholder="Rua" className="md:col-span-2" />
                      <DesignSystemInput placeholder="Número" />
                      <DesignSystemInput placeholder="Complemento" />
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-4">
                    <h3 className="text-body-sm font-semibold">Confirmação</h3>
                    <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6 space-y-3">
                      <div className="flex justify-between text-body-sm">
                        <span className="text-[hsl(var(--text-label))]">Nome:</span>
                        <span className="text-body-sm font-medium">João Silva</span>
                      </div>
                      <div className="flex justify-between text-body-sm">
                        <span className="text-[hsl(var(--text-label))]">Email:</span>
                        <span className="text-body-sm font-medium">joao@email.com</span>
                      </div>
                      <div className="flex justify-between text-body-sm">
                        <span className="text-[hsl(var(--text-label))]">Endereço:</span>
                        <span className="text-body-sm font-medium">Rua Exemplo, 123</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <StepperNavigation
                currentStep={currentStep}
                totalSteps={wizardSteps.length}
                onNext={() => setCurrentStep(currentStep + 1)}
                onPrevious={() => setCurrentStep(currentStep - 1)}
                onComplete={() => toast.success('Cadastro concluído!')}
              />
            </div>
          </DesignSystemCard>
        </ExampleBlock>

        <div className="mt-6 bg-[hsl(var(--background-secondary))] rounded-lg p-4">
          <p className="text-body-sm text-[hsl(var(--text-label))]">
            <strong>Componentes:</strong> Card, Stepper, StepperNavigation, Input (múltiplos), Toast
          </p>
        </div>
      </Section>

      <Section title="Diretrizes de Formulários">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6">
            <div className="flex items-center gap-2 mb-3 text-body font-semibold">
              <CheckCircle className="w-6 h-6 text-[hsl(var(--action-primary))]" />
              Boas Pr�ticas
            </div>
            <ul className="space-y-2 text-body-sm text-[hsl(var(--text-label))] list-disc list-inside">
              <li>Use �cones para identifica��o r�pida</li>
              <li>Agrupe campos relacionados</li>
              <li>Mostre progresso em formul�rios longos</li>
              <li>Garanta valida��o em tempo real</li>
              <li>Mantenha labels claros e descritivos</li>
              <li>Ofere�a feedback imediato de erros</li>
              <li>Priorize bot�es fullWidth em mobile</li>
            </ul>
          </div>

          <div className="bg-[hsl(var(--background-secondary))] rounded-lg p-6">
            <div className="flex items-center gap-2 mb-3 text-body font-semibold">
              <Square className="w-6 h-6 text-[hsl(var(--action-primary))]" />
              Estrutura
            </div>
            <ul className="space-y-2 text-body-sm text-[hsl(var(--text-label))] list-disc list-inside">
              <li>Espa�amento: 16px (space-y-4) entre campos</li>
              <li>Grid: 2 colunas em desktop (md:grid-cols-2)</li>
              <li>Card com padding interno de p-8</li>
              <li>T�tulo e descri��o sempre no topo</li>
              <li>Bot�es alinhados na base do card</li>
              <li>Max-width controlado para legibilidade</li>
            </ul>
          </div>
        </div>
      </Section>
    </DocumentationBlock>
  );
}

