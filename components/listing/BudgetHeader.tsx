"use client";

import {
  useTaskStore,
  selectListingBudgetLimit,
  selectListingEstimatedRemain,
} from "@/stores/taskStore";

export function BudgetHeader() {
  const limit = useTaskStore(selectListingBudgetLimit);
  const remain = useTaskStore(selectListingEstimatedRemain);
  const selectedCount = useTaskStore(
    (s) => s.listingDraft.selectedItems.length
  );

  const hasItems = selectedCount > 0;

  return (
    <div className="flex items-center justify-between text-body">
      <span className="text-body-secondary">
        {hasItems
          ? `Estimated Remain $${remain.toFixed(2)} / $${limit.toFixed(2)}`
          : `Budget $${limit.toFixed(2)}`}
      </span>
      {hasItems && (
        <span className="text-body-secondary">
          Cart: {selectedCount}
        </span>
      )}
    </div>
  );
}
