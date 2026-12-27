import { Suspense } from "react";
import { getToolMetadata } from "@/config/tools";
import ToolShell from "@/components/ToolShell";
import AgeCalculatorClient from "./AgeCalculatorClient";

export const metadata = getToolMetadata("age-calculator");

export default function AgeCalculatorPage() {
  return (
    <ToolShell slug="age-calculator">
      <Suspense
        fallback={
          <div className="py-8 text-center text-sm text-slate-500">
            Loading calculator...
          </div>
        }
      >
        <AgeCalculatorClient />
      </Suspense>
    </ToolShell>
  );
}
