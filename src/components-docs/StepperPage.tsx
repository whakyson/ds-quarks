import React, { useState } from 'react';
import { DocumentationBlock, Section } from '../shared/DocumentationBlock';
import { ExampleBlock } from '../shared/ExampleBlock';
import { CodeSnippet } from '../shared/CodeSnippet';
import { DesignSystemStepper, StepperNavigation } from '../components/DesignSystemStepper';
import { User, MapPin, CreditCard, Check as CheckIcon } from 'lucide-react';

export function StepperPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [verticalStep, setVerticalStep] = useState(1);

  const steps = [
    { id: '1', label: 'Informações', description: 'Dados básicos' },
    { id: '2', label: 'Endereço', description: 'Localização' },
    { id: '3', label: 'Pagamento', description: 'Forma de pagamento' },
    { id: '4', label: 'Confirmação', description: 'Revisar dados' },
  ];

  const iconSteps = [
    { id: '1', label: 'Perfil', icon: <User className="w-5 h-5" /> },
    { id: '2', label: 'Localização', icon: <MapPin className="w-5 h-5" /> },
    { id: '3', label: 'Pagamento', icon: <CreditCard className="w-5 h-5" /> },
    { id: '4', label: 'Concluir', icon: <CheckIcon className="w-5 h-5" /> },
  ];

  return (
    <DocumentationBlock
      title="Stepper"
      technicalName="Stepper / Wizard"
      category="Components"
      description="Navegação multi-step para wizards e formulários. Steppers QUARKS suportam horizontal/vertical, ícones e navegação."
    >
      <Section title="Horizontal (Padrão)">
        <ExampleBlock>
          <DesignSystemStepper
            steps={steps}
            currentStep={currentStep}
          />
        </ExampleBlock>

        <div className="mt-6">
          <StepperNavigation
            currentStep={currentStep}
            totalSteps={steps.length}
            onNext={() => setCurrentStep(Math.min(currentStep + 1, steps.length - 1))}
            onPrevious={() => setCurrentStep(Math.max(currentStep - 1, 0))}
            onComplete={() => alert('Concluído!')}
          />
        </div>

        <CodeSnippet
          language="tsx"
          code={`const [currentStep, setCurrentStep] = useState(0);

const steps = [
  { id: '1', label: 'Passo 1', description: 'Descrição' },
  { id: '2', label: 'Passo 2' },
];

<DesignSystemStepper
  steps={steps}
  currentStep={currentStep}
/>`}
        />
      </Section>

      <Section title="Com Ícones">
        <ExampleBlock>
          <DesignSystemStepper
            steps={iconSteps}
            currentStep={2}
          />
        </ExampleBlock>
      </Section>

      <Section title="Vertical">
        <ExampleBlock>
          <DesignSystemStepper
            steps={steps}
            currentStep={verticalStep}
            orientation="vertical"
            onStepClick={setVerticalStep}
            allowClickPreviousSteps
          />
        </ExampleBlock>
      </Section>

      <Section title="Tamanhos">
        <div className="space-y-8">
          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Small</h4>
            <ExampleBlock>
              <DesignSystemStepper
                steps={steps.slice(0, 3)}
                currentStep={1}
                size="sm"
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Medium</h4>
            <ExampleBlock>
              <DesignSystemStepper
                steps={steps.slice(0, 3)}
                currentStep={1}
                size="md"
              />
            </ExampleBlock>
          </div>

          <div>
            <h4 className="text-[hsl(var(--text-emphasis))] mb-3">Large</h4>
            <ExampleBlock>
              <DesignSystemStepper
                steps={steps.slice(0, 3)}
                currentStep={1}
                size="lg"
              />
            </ExampleBlock>
          </div>
        </div>
      </Section>

      <Section title="StepperNavigation">
        <ExampleBlock>
          <StepperNavigation
            currentStep={2}
            totalSteps={4}
            onNext={() => {}}
            onPrevious={() => {}}
            nextLabel="Próximo"
            previousLabel="Voltar"
            completeLabel="Finalizar"
          />
        </ExampleBlock>

        <CodeSnippet
          language="tsx"
          code={`import { StepperNavigation } from './components/DesignSystemStepper';

<StepperNavigation
  currentStep={currentStep}
  totalSteps={steps.length}
  onNext={handleNext}
  onPrevious={handlePrevious}
  onComplete={handleComplete}
/>`}
        />
      </Section>

      <Section title="API / Props">
        <div className="bg-[hsl(var(--background-secondary))] rounded-lg shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[hsl(var(--background-primary))]">
              <tr>
                <th className="px-6 py-4 text-left font-medium">Prop</th>
                <th className="px-6 py-4 text-left font-medium">Tipo</th>
                <th className="px-6 py-4 text-left font-medium">Padrão</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[hsl(var(--border-default))]">
              <tr>
                <td className="px-6 py-4"><code>steps</code></td>
                <td className="px-6 py-4">Step[]</td>
                <td className="px-6 py-4">-</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>currentStep</code></td>
                <td className="px-6 py-4">number</td>
                <td className="px-6 py-4">-</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>orientation</code></td>
                <td className="px-6 py-4">horizontal | vertical</td>
                <td className="px-6 py-4">horizontal</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>size</code></td>
                <td className="px-6 py-4">sm | md | lg</td>
                <td className="px-6 py-4">md</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><code>allowClickPreviousSteps</code></td>
                <td className="px-6 py-4">boolean</td>
                <td className="px-6 py-4">false</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
    </DocumentationBlock>
  );
}
