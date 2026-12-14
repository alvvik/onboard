"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export const onboardingSteps = [
  { id: "welcome", label: "Welccome" },
  {
    id: "systemSetup", label: "System setup"
  }
] as const;

export type OnboardingStepId = (typeof onboardingSteps)[number]["id"];

const StepContext = createContext<{
  currentStep: OnboardingStepId;
  setCurrentStep: (step: OnboardingStepId) => void;
} | null>(null);

export function StepContextProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState<OnboardingStepId>("welcome");

  return (
    <StepContext.Provider value={{ currentStep, setCurrentStep }}>
      {children}
    </StepContext.Provider>
  );
}

export function useStepContext() {
  const context = useContext(StepContext);
  if (!context) {
    throw new Error("useStepContext must be used within a StepContextProvider");
  }
  return context;
}
