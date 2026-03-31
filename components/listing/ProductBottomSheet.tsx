"use client";

import { useState, useEffect } from "react";
import type { CatalogItem } from "@/lib/catalog";
import { getEstPrice } from "@/lib/catalog";

type ProductBottomSheetProps = {
  open: boolean;
  onClose: () => void;
  item: CatalogItem | null;
  onAdd: (item: CatalogItem, quantity: number) => void;
};

export function ProductBottomSheet({
  open,
  onClose,
  item,
  onAdd,
}: ProductBottomSheetProps) {
  const [quantity, setQuantity] = useState(1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) setQuantity(1);
  }, [open, item?.id]);

  const handleAdd = () => {
    if (!item) return;
    onAdd(item, quantity);
    onClose();
  };

  if (!item) return null;

  const estPrice = getEstPrice(item);
  const priceRange = `$${item.minPrice.toFixed(2)} – $${item.maxPrice.toFixed(2)}`;

  return (
    <>
      <div
        role="presentation"
        aria-hidden={!open}
        className="fixed inset-0 z-40 transition-opacity duration-200 ease-out"
        style={{
          backgroundColor: open ? "rgba(0,0,0,0.4)" : "transparent",
          pointerEvents: open ? "auto" : "none",
          opacity: mounted && open ? 1 : 0,
        }}
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-sheet-title"
        className="fixed left-0 right-0 bottom-0 z-50 flex flex-col bg-[var(--color-card-background)] transition-transform duration-300 ease-out"
        style={{
          borderRadius: "var(--radius-lg) var(--radius-lg) 0 0",
          boxShadow: "0 -4px 24px rgba(0,0,0,0.15)",
          transform: mounted && open ? "translateY(0)" : "translateY(100%)",
          paddingBottom: "env(safe-area-inset-bottom, 0px)",
        }}
      >
        <div className="flex flex-col gap-6 p-6 pt-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 flex-1 items-center gap-4">
              <span
                className="flex h-16 w-16 shrink-0 items-center justify-center text-5xl leading-none"
                aria-hidden
              >
                {item.iconValue ?? "📦"}
              </span>
              <div className="min-w-0 flex-1">
                <h2
                  id="product-sheet-title"
                  className="text-screen-title truncate"
                  style={{ fontSize: "24px", lineHeight: 1.2 }}
                >
                  {item.name}
                </h2>
                <p
                  className="text-body mt-0.5"
                  style={{ color: "var(--color-stone-grey)" }}
                >
                  {priceRange} / {item.unit}
                </p>
                
              </div>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-opacity active:opacity-80"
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

          <div className="flex items-center gap-4">
            <span
              className="text-body"
              style={{ color: "var(--color-charcoal)" }}
            >
              Quantity:
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-cloud-grey)] transition-opacity active:opacity-80"
                style={{
                  color: "var(--color-charcoal)",
                  fontSize: "18px",
                  fontWeight: 600,
                }}
              >
                −
              </button>
              <span
                className="min-w-[2.5rem] text-center text-body font-semibold tabular-nums"
                style={{ color: "var(--color-charcoal)" }}
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-cloud-grey)] transition-opacity active:opacity-80"
                style={{
                  color: "var(--color-charcoal)",
                  fontSize: "18px",
                  fontWeight: 600,
                }}
              >
                +
              </button>
            </div>
          </div>

          <button
            type="button"
            className="primary-button text-button-label w-full"
            onClick={handleAdd}
          >
            Add to consideration
          </button>
        </div>
      </div>
    </>
  );
}
