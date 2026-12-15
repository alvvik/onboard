"use client";

import { onboardingSteps, useStepContext } from "@/contexts/StepContext";

export function Sidebar() {
  const { currentStep } = useStepContext();
  const currentIndex = onboardingSteps.findIndex(
    (step) => step.id === currentStep,
  );

  return (
    <aside
      className="w-64 shrink-0 border-r border-base-300 p-6"
      aria-label="Configuration steps"
    >
      <ul className="steps steps-vertical">
        {onboardingSteps.map((step, index) => (
          <li
            key={step.id}
            className={`step ${index === currentIndex ? "step-primary" : ""}`}
            aria-current={step.id === currentStep ? "step" : undefined}
          >
            {step.label}
          </li>
        ))}
      </ul>
    </aside>
  );
}
