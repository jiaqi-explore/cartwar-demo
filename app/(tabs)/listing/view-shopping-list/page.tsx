"use client";

import { useRouter } from "next/navigation";
import { useTaskStore } from "@/stores/taskStore";
import { SkeletonScreen } from "@/components/skeletons/SkeletonScreen";

export default function ViewShoppingListPage() {
  const router = useRouter();
  const selectedItems = useTaskStore((s) => s.listingDraft.selectedItems);
  const setDraftItemQuantity = useTaskStore((s) => s.setDraftItemQuantity);
  const removeDraftItem = useTaskStore((s) => s.removeDraftItem);

  return (
    <SkeletonScreen title="View shopping list" backHref="/listing/select-items">
      <div className="flex flex-col gap-4">
        {selectedItems.length === 0 ? (
          <p className="text-body text-body-secondary">
            No items yet. Add from categories.
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {selectedItems.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-4 py-2 border-b border-[var(--color-cloud-grey)]"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-body truncate">{item.name}</p>
                  <p className="text-body-sm text-body-secondary">
                    ${(item.estPrice ?? 0).toFixed(2)} × {item.quantity ?? 1}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setDraftItemQuantity(
                        item.id,
                        (item.quantity ?? 1) - 1
                      )
                    }
                    className="w-8 h-8 rounded-full border border-[var(--color-cloud-grey)] text-body"
                  >
                    −
                  </button>
                  <span className="text-body min-w-[1.5rem] text-center">
                    {item.quantity ?? 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setDraftItemQuantity(
                        item.id,
                        (item.quantity ?? 1) + 1
                      )
                    }
                    className="w-8 h-8 rounded-full border border-[var(--color-cloud-grey)] text-body"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => removeDraftItem(item.id)}
                    className="text-body-secondary text-body-sm underline"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <button
          type="button"
          className="primary-button text-button-label w-full mt-4"
          onClick={() => router.push("/listing/set-budget-confirm")}
          disabled={selectedItems.length === 0}
        >
          Next
        </button>
      </div>
    </SkeletonScreen>
  );
}
