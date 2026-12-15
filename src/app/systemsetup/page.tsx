"use client";

import { useEffect } from "react";

import { useStepContext } from "@/contexts/StepContext";

export default function SystemSetup() {
  const { setCurrentStep } = useStepContext();

  useEffect(() => {
    setCurrentStep("systemSetup");
  }, [setCurrentStep]);

  return (
    <div>
    </div>
  );
}
