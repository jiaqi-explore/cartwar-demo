"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useTaskStore } from "@/stores/taskStore";
import { SkeletonScreen } from "@/components/skeletons/SkeletonScreen";

const MIN_BUDGET = 0;
const STEP = 5;

export default function SetBudgetConfirmPage() {
  const router = useRouter();
  const budgetLimitDraft = useTaskStore(
    (s) => s.listingDraft.budgetLimitDraft
  );
  const setBudgetLimitDraft = useTaskStore((s) => s.setBudgetLimitDraft);
  const saveAsTask = useTaskStore((s) => s.saveAsTask);

  const [localLimit, setLocalLimit] = useState(budgetLimitDraft ?? 0);

  useEffect(() => {
    setLocalLimit(budgetLimitDraft ?? 0);
  }, [budgetLimitDraft]);

  const handleDecrement = () => {
    setLocalLimit((prev) => Math.max(MIN_BUDGET, prev - STEP));
  };

  const handleIncrement = () => {
    setLocalLimit((prev) => prev + STEP);
  };

  const handleSaveAsTask = () => {
    setBudgetLimitDraft(localLimit);
    saveAsTask({ title: "Grocery shopping" });
    router.push("/shopping/ready");
  };

  return (
    <SkeletonScreen title="Set budget" backHref="/listing/view-shopping-list">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleDecrement}
            className="w-12 h-12 rounded-full border-2 border-[var(--color-cloud-grey)] text-body text-xl font-bold"
          >
            −
          </button>
          <span className="text-body font-semibold min-w-[4rem] text-center">
            ${localLimit}
          </span>
          <button
            type="button"
            onClick={handleIncrement}
            className="w-12 h-12 rounded-full border-2 border-[var(--color-cloud-grey)] text-body text-xl font-bold"
          >
            +
          </button>
        </div>

        <div className="flex flex-col gap-3 mt-4">
          <button
            type="button"
            className="primary-button text-button-label w-full"
            onClick={handleSaveAsTask}
          >
            Save as task
          </button>
          <button
            type="button"
            className="py-3 rounded-[16px] border border-[var(--color-cloud-grey)] text-body"
            onClick={() => router.back()}
          >
            Back
          </button>
        </div>
      </div>
    </SkeletonScreen>
  );
}
