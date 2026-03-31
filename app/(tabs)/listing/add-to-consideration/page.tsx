"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { getItemById, getEstPrice } from "@/lib/catalog";
import { useTaskStore } from "@/stores/taskStore";
import { SkeletonScreen } from "@/components/skeletons/SkeletonScreen";

function AddToConsiderationContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const itemId = searchParams.get("itemId") ?? "";
  const category = searchParams.get("category") ?? "";
  const catalogItem = useMemo(() => getItemById(itemId), [itemId]);
  const backHref =
    category ? `/listing/select-items?category=${category}` : "/listing/select-items";

  const [quantity, setQuantity] = useState(1);
  const addPlannedItem = useTaskStore((s) => s.addPlannedItem);

  const handleAdd = () => {
    if (!catalogItem) {
      router.back();
      return;
    }
    const estPrice = getEstPrice(catalogItem);
    addPlannedItem({
      id: catalogItem.id,
      name: catalogItem.name,
      iconType: catalogItem.iconType,
      iconValue: catalogItem.iconValue,
      estPrice,
      minPrice: catalogItem.minPrice,
      maxPrice: catalogItem.maxPrice,
      quantity,
    });
    router.back();
  };

  if (!catalogItem) {
    return (
      <SkeletonScreen title="Item" backHref={backHref}>
        <p className="text-body-secondary">Item not found.</p>
      </SkeletonScreen>
    );
  }

  const estPrice = getEstPrice(catalogItem);

  return (
    <SkeletonScreen title={catalogItem.name} backHref={backHref}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <span className="text-4xl">{catalogItem.iconValue ?? "📦"}</span>
          <div>
            <p className="text-body">{catalogItem.name}</p>
            <p className="text-body-secondary">
              ~${estPrice.toFixed(2)} / {catalogItem.unit}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-body">Quantity:</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-10 h-10 rounded-full border border-[var(--color-cloud-grey)] text-body"
            >
              −
            </button>
            <span className="text-body min-w-[2rem] text-center">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="w-10 h-10 rounded-full border border-[var(--color-cloud-grey)] text-body"
            >
              +
            </button>
          </div>
        </div>
        <button
          type="button"
          className="primary-button text-button-label w-full mt-4"
          onClick={handleAdd}
        >
          Add to list
        </button>
      </div>
    </SkeletonScreen>
  );
}

export default function AddToConsiderationPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AddToConsiderationContent />
    </Suspense>
  );
}
