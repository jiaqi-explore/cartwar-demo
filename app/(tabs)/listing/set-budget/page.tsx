"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTaskStore } from "@/stores/taskStore";
import { ScreenShell } from "@/components/layout/ScreenShell";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

const STEP = 5;
const MIN = 0;
const DEFAULT_BUDGET = 50;

export default function SetBudgetLimitPage() {
  const router = useRouter();
  const limit = useTaskStore((s) => s.listingDraft.budgetLimitDraft);
  const setBudgetLimitDraft = useTaskStore((s) => s.setBudgetLimitDraft);

  const [value, setValue] = useState(MIN);

  useEffect(() => {
    if (limit != null && limit >= MIN) {
      setValue(limit);
    } else {
      setValue(DEFAULT_BUDGET);
    }
  }, [limit]);

  const handleDecrement = () => {
    setValue((v) => Math.max(MIN, v - STEP));
  };

  const handleIncrement = () => {
    setValue((v) => v + STEP);
  };

  const handleSubmit = () => {
    setBudgetLimitDraft(value);
    router.push("/listing/join-planning");
  };

  return (
    <ScreenShell
      variant="card"
      title="Set budget limit"
      backHref="/listing"
      primaryAction={
        <PrimaryButton fullWidth onClick={handleSubmit}>
          Next
        </PrimaryButton>
      }
    >
      <div
        className="flex flex-col items-center gap-2 w-full"
        style={{
          marginTop: "48px",
          marginBottom: "48px",
        }}
      >
        <p
          className="text-body text-center w-full"
          style={{ color: "var(--color-stone-grey)" }}
        >
          Recommended budget
        </p>
        <div
          className="flex items-center w-full max-w-[280px] rounded-full py-3 px-3 gap-2 bg-[var(--color-soft-fill)]"
          style={{
            backgroundColor: "var(--color-soft-fill, #efefef)",
            borderRadius: "var(--radius-pill)",
          }}
        >
          <button
            type="button"
            aria-label="Decrease budget"
            onClick={handleDecrement}
            className="flex items-center justify-center w-12 h-12 rounded-full shrink-0 text-white transition-opacity active:opacity-80"
            style={{
              backgroundColor: "var(--color-tangerine)",
              fontSize: "28px",
              lineHeight: 1,
              fontFamily: "var(--font-nunito)",
              fontWeight: 700,
            }}
          >
            −
          </button>
          <span
            className="flex-1 text-center font-bold min-w-0 tabular-nums"
            style={{
              color: "var(--color-charcoal)",
              fontSize: "48px",
              lineHeight: 1.1,
              fontFamily: "var(--font-nunito)",
            }}
          >
            $ {value}
          </span>
          <button
            type="button"
            aria-label="Increase budget"
            onClick={handleIncrement}
            className="flex items-center justify-center w-12 h-12 rounded-full shrink-0 text-white transition-opacity active:opacity-80"
            style={{
              backgroundColor: "var(--color-tangerine)",
              fontSize: "28px",
              lineHeight: 1,
              fontFamily: "var(--font-nunito)",
              fontWeight: 700,
            }}
          >
            +
          </button>
        </div>
      </div>
    </ScreenShell>
  );
}
