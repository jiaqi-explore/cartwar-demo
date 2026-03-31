"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTaskStore } from "@/stores/taskStore";

type ShoppingListModalProps = {
  open: boolean;
  onClose: () => void;
};

export function ShoppingListModal({ open, onClose }: ShoppingListModalProps) {
  const router = useRouter();
  const selectedItems = useTaskStore((s) => s.listingDraft.selectedItems);
  const setDraftItemQuantity = useTaskStore((s) => s.setDraftItemQuantity);
  const removeDraftItem = useTaskStore((s) => s.removeDraftItem);
  const saveAsTask = useTaskStore((s) => s.saveAsTask);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleNext = () => {
    // Create task from current listing draft and go to Shopping home.
    saveAsTask({ title: "Grocery shopping" });
    onClose();
    router.push("/shopping");
  };

  return (
    <>
      <div
        role="presentation"
        className="fixed inset-0 z-40"
        style={{ backgroundColor: "rgba(0,0,0,0.35)" }}
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="shopping-list-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center px-4"
        onClick={onClose}
      >
        <div
          className="w-full max-w-[380px] rounded-[var(--radius-lg)] bg-[var(--color-card-background)] shadow-[var(--shadow-elevation-2)]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between gap-4 px-5 pt-5">
            <h2
              id="shopping-list-modal-title"
              className="text-screen-title"
              style={{ fontSize: "24px", lineHeight: 1.2 }}
            >
              Shopping list
            </h2>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full transition-opacity active:opacity-80"
              style={{
                backgroundColor: "var(--color-soft-fill)",
                color: "var(--color-charcoal)",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="px-5 pt-4">
            {selectedItems.length === 0 ? (
              <p className="text-body" style={{ color: "var(--color-stone-grey)" }}>
                No items yet. Add from categories.
              </p>
            ) : (
              <ul className="max-h-[48vh] overflow-auto pr-1 flex flex-col gap-2">
                {selectedItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-[16px] bg-[var(--color-soft-fill)] px-4 py-3"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <span className="text-2xl" aria-hidden>
                        {item.iconValue ?? "📦"}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className="truncate font-semibold"
                          style={{
                            color: "var(--color-charcoal)",
                            fontSize: "16px",
                            lineHeight: 1.2,
                          }}
                        >
                          {item.name}
                        </p>
                        <p
                          className="mt-0.5"
                          style={{
                            color: "var(--color-stone-grey)",
                            fontSize: "13px",
                            lineHeight: 1.3,
                          }}
                        >
                          ${(item.estPrice ?? 0).toFixed(2)} × {item.quantity ?? 1}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setDraftItemQuantity(item.id, (item.quantity ?? 1) - 1)
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-cloud-grey)] transition-opacity active:opacity-80"
                        style={{ color: "var(--color-charcoal)", fontSize: "18px" }}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="min-w-[1.5rem] text-center text-body tabular-nums">
                        {item.quantity ?? 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setDraftItemQuantity(item.id, (item.quantity ?? 1) + 1)
                        }
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-cloud-grey)] transition-opacity active:opacity-80"
                        style={{ color: "var(--color-charcoal)", fontSize: "18px" }}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => removeDraftItem(item.id)}
                        className="flex h-9 w-9 items-center justify-center rounded-full transition-colors active:opacity-80"
                        style={{ color: "var(--color-stone-grey)" }}
                        aria-label="Remove item"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden
                        >
                          <path d="M3 6h18" />
                          <path d="M8 6V4h8v2" />
                          <path d="M19 6l-1 14H6L5 6" />
                          <path d="M10 11v6" />
                          <path d="M14 11v6" />
                        </svg>
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="px-5 pb-5 pt-4 flex flex-col gap-3">
            <button
              type="button"
              className="primary-button text-button-label w-full"
              onClick={handleNext}
              disabled={selectedItems.length === 0}
            >
              Save as task
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
