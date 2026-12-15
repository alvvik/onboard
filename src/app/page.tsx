"use client";
import { getUserSystem } from "@/utils/utils";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { useEffect } from "react";

import { useStepContext } from "@/contexts/StepContext";



export default function Home() {
  const { setCurrentStep } = useStepContext();

  useEffect(() => {
    setCurrentStep("welcome");
  }, [setCurrentStep]);


  const system = getUserSystem();
  return (
    <div className="flex min-h-screen  items-center justify-center gap-6 flex-col">
      <h1 className="text-9xl">👋</h1>
      <h2 className="text-2xl font-bold">
        Welcome to your {" "}
        <span style={{ color: system.color }} className="font-black">
          {system.name}
        </span>
      </h2>
      <Link
        className=" text-xl btn btn-soft btn-primary flex justify-center items-center gap-2"
        href={"systemsetup"}
      >
        Next
        <ChevronRight className="size-5" />
      </Link>
    </div >
  );
}
