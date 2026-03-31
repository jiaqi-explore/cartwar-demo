"use client";

import Image from "next/image";
import { useTaskStore } from "@/stores/taskStore";
import { ScreenShell } from "@/components/layout/ScreenShell";

export default function OurBudgetLimitsPage() {
  const budget = useTaskStore((s) => s.budget);

  return (
    <ScreenShell
      variant="card"
      title="Our Budget"
      backHref="/shopping"
      primaryLabel="Start shopping"
      primaryHref="/shopping/task"
    >
      <div className="flex flex-col gap-6">
        <p className="text-body-lg text-body-secondary text-center">
          This is the budget for today&apos;s shopping task.
        </p>
        <div className="flex justify-center">
          <Image
            src="/illustrations/store.png"
            alt=""
            width={200}
            height={160}
            className="h-auto w-[200px] object-contain"
          />
        </div>
        <div
          className="flex items-center justify-center rounded-[var(--radius-pill)] py-3 px-3 gap-2"
          style={{ backgroundColor: "var(--color-soft-fill)" }}
        >
          <span
            className="tabular-nums font-bold"
            style={{
              color: "var(--color-charcoal)",
              fontSize: "48px",
              lineHeight: 1.1,
              fontFamily: "var(--font-nunito)",
            }}
          >
            ${budget.limit}
          </span>
        </div>
      </div>
    </ScreenShell>
  );
}
