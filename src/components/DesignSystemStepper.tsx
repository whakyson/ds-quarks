import { ReactNode } from "react";
import { Check } from "lucide-react";

export interface Step {
  id: string;
  label: string;
  description?: string;
  icon?: ReactNode;
}

interface DesignSystemStepperProps {
  steps: Step[];
  currentStep: number;
  orientation?: "horizontal" | "vertical";
  size?: "sm" | "md" | "lg";
  onStepClick?: (index: number) => void;
  allowClickPreviousSteps?: boolean;
}

export function DesignSystemStepper({
  steps,
  currentStep,
  orientation = "horizontal",
  size = "md",
  onStepClick,
  allowClickPreviousSteps = false,
}: DesignSystemStepperProps) {
  const sizeConfig = {
    sm: {
      circle: "w-8 h-8",
      icon: "w-4 h-4",
      font: "text-sm",
      connector: "h-0.5",
    },
    md: {
      circle: "w-10 h-10",
      icon: "w-5 h-5",
      font: "text-sm",
      connector: "h-0.5",
    },
    lg: {
      circle: "w-12 h-12",
      icon: "w-6 h-6",
      font: "text-base",
      connector: "h-1",
    },
  };

  const config = sizeConfig[size];

  const handleStepClick = (index: number) => {
    if (!onStepClick) return;
    
    // Permite clicar apenas em steps anteriores se habilitado
    if (allowClickPreviousSteps && index < currentStep) {
      onStepClick(index);
    }
    // Sempre permite clicar no step atual
    if (index === currentStep) {
      onStepClick(index);
    }
  };

  const getStepStatus = (index: number) => {
    if (index < currentStep) return "completed";
    if (index === currentStep) return "current";
    return "upcoming";
  };

  const StepCircle = ({ step, index }: { step: Step; index: number }) => {
    const status = getStepStatus(index);
    const isClickable = allowClickPreviousSteps && index < currentStep;

    const statusStyles = {
      completed: "bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] border-[hsl(var(--action-primary))]",
      current: "bg-[hsl(var(--action-primary))] text-[hsl(var(--text-on-primary))] border-[hsl(var(--action-primary))]",
      upcoming: "bg-[hsl(var(--background-primary))] text-[hsl(var(--text-muted))] border-[hsl(var(--border-default))]",
    };

    return (
      <div
        className={`
          ${config.circle}
          rounded-full
          border-2
          flex items-center justify-center
          transition-all
          ${statusStyles[status]}
          ${isClickable ? "cursor-pointer hover:scale-110" : ""}
        `}
        onClick={() => handleStepClick(index)}
        style={{ fontWeight: 600 }}
      >
        {status === "completed" ? (
          <Check className={config.icon} />
        ) : step.icon ? (
          <span className={config.icon}>{step.icon}</span>
        ) : (
          <span className={config.font}>{index + 1}</span>
        )}
      </div>
    );
  };

  const StepLabel = ({ step, index }: { step: Step; index: number }) => {
    const status = getStepStatus(index);

    return (
      <div className={orientation === "horizontal" ? "text-center" : "ml-4"}>
        <div
          className={`
            ${config.font}
            ${status === "current" ? "text-[hsl(var(--text-emphasis))] font-semibold" : "text-[hsl(var(--text-label))]"}
          `}
        >
          {step.label}
        </div>
        {step.description && (
          <div className="text-xs text-[hsl(var(--text-muted))] mt-1">
            {step.description}
          </div>
        )}
      </div>
    );
  };

  const Connector = ({ index }: { index: number }) => {
    const status = getStepStatus(index);
    const nextStatus = getStepStatus(index + 1);

    return (
      <div
        className={`
          ${orientation === "horizontal" ? `flex-1 ${config.connector}` : `w-0.5 h-8 ml-5`}
          ${status === "completed" ? "bg-[hsl(var(--action-primary))]" : "bg-[hsl(var(--border-default))]"}
          transition-colors
        `}
      />
    );
  };

  if (orientation === "vertical") {
    return (
      <div className="space-y-0">
        {steps.map((step, index) => (
          <div key={step.id}>
            <div className="flex items-start">
              <StepCircle step={step} index={index} />
              <StepLabel step={step} index={index} />
            </div>
            {index < steps.length - 1 && <Connector index={index} />}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center w-full">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center flex-1 last:flex-none">
          <div className="flex flex-col items-center">
            <StepCircle step={step} index={index} />
            <div className="mt-2 min-h-[40px]">
              <StepLabel step={step} index={index} />
            </div>
          </div>
          {index < steps.length - 1 && <Connector index={index} />}
        </div>
      ))}
    </div>
  );
}

// Stepper Navigation Buttons
interface StepperNavigationProps {
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onPrevious: () => void;
  onComplete?: () => void;
  nextLabel?: string;
  previousLabel?: string;
  completeLabel?: string;
  disableNext?: boolean;
}

export function StepperNavigation({
  currentStep,
  totalSteps,
  onNext,
  onPrevious,
  onComplete,
  nextLabel = "Próximo",
  previousLabel = "Voltar",
  completeLabel = "Finalizar",
  disableNext = false,
}: StepperNavigationProps) {
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  return (
    <div className="flex items-center justify-between gap-4 mt-8">
      <button
        onClick={onPrevious}
        disabled={isFirstStep}
        className="
          px-6 py-2.5 rounded-full
          border border-[hsl(var(--border-default))]
          text-[hsl(var(--text-emphasis))]
          hover:bg-[hsl(var(--background-secondary))]
          transition-colors
          disabled:opacity-50
          disabled:cursor-not-allowed
        "
      >
        {previousLabel}
      </button>

      <button
        onClick={isLastStep && onComplete ? onComplete : onNext}
        disabled={disableNext}
        className="
          px-6 py-2.5 rounded-full
          bg-[hsl(var(--action-primary))] hover:bg-[hsl(var(--action-primary-hover))]
          text-[hsl(var(--text-on-primary))]
          transition-colors
          disabled:opacity-50
          disabled:cursor-not-allowed
          font-medium
        "
      >
        {isLastStep ? completeLabel : nextLabel}
      </button>
    </div>
  );
}



