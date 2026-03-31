"use client";

import { Suspense, useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  getCategories,
  getItemsByCategory,
  getEstPrice,
  type CategoryKey,
  type CatalogItem,
} from "@/lib/catalog";
import {
  useTaskStore,
  selectListingEstimatedRemain,
} from "@/stores/taskStore";
import { ScreenShell } from "@/components/layout/ScreenShell";
import { ProductBottomSheet } from "@/components/listing/ProductBottomSheet";
import { ShoppingListModal } from "@/components/listing/ShoppingListModal";

const CATEGORY_ICONS: Record<CategoryKey, string> = {
  vegetables: "🥬",
  fruit: "🍎",
  protein: "🥩",
  staples: "🍞",
  dairy: "🧈",
  treats: "🍪",
};

const CATEGORY_ACCENT: Record<CategoryKey, string> = {
  vegetables: "#2FA84F",
  fruit: "#F48B5B",
  protein: "#E58C8C",
  staples: "#C78B52",
  dairy: "#7BB8F2",
  treats: "#FF9B54",
};

const CATEGORY_KEYS: CategoryKey[] = [
  "vegetables",
  "fruit",
  "protein",
  "staples",
  "dairy",
  "treats",
];

function SelectItemsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") ?? null;
  const categoryKey = useMemo((): CategoryKey | null => {
    if (!categoryParam) return null;
    return CATEGORY_KEYS.includes(categoryParam as CategoryKey)
      ? (categoryParam as CategoryKey)
      : null;
  }, [categoryParam]);

  const effectiveCategory: CategoryKey = categoryKey ?? "vegetables";
  const estimatedRemain = useTaskStore(selectListingEstimatedRemain);
  const selectedItems = useTaskStore((s) => s.listingDraft.selectedItems);
  const selectedCount = selectedItems.length;
  const selectedIds = useMemo(
    () => new Set(selectedItems.map((i) => i.id)),
    [selectedItems]
  );
  const categories = useMemo(() => getCategories(), []);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);
  const sheetOpen = selectedItem !== null;
  const [shoppingListOpen, setShoppingListOpen] = useState(false);

  useEffect(() => {
    if (searchParams.get("openList") === "true") {
      setShoppingListOpen(true);
    }
  }, [searchParams]);

  const addPlannedItem = useTaskStore((s) => s.addPlannedItem);

  const isSearchMode = searchQuery.trim().length > 0;

  const handleOpenSheet = (item: CatalogItem) => {
    setSelectedItem(item);
  };

  const handleCloseSheet = () => {
    setSelectedItem(null);
  };

  const handleAddToConsideration = (item: CatalogItem, quantity: number) => {
    const estPrice = getEstPrice(item);
    addPlannedItem({
      id: item.id,
      name: item.name,
      iconType: item.iconType,
      iconValue: item.iconValue,
      estPrice,
      minPrice: item.minPrice,
      maxPrice: item.maxPrice,
      quantity,
    });
  };

  const items = useMemo(() => {
    if (!isSearchMode) {
      return getItemsByCategory(effectiveCategory);
    }
    const q = searchQuery.trim().toLowerCase();
    return CATEGORY_KEYS.flatMap((cat) => getItemsByCategory(cat)).filter(
      (item) => item.name.toLowerCase().includes(q)
    );
  }, [effectiveCategory, searchQuery, isSearchMode]);

  const budgetPill = (
    <div
      className="shrink-0 rounded-full bg-[var(--color-card-background)] py-2 px-4"
      style={{ borderRadius: "var(--radius-pill)" }}
    >
      <span
        className="font-semibold tabular-nums"
        style={{
          color: "var(--color-charcoal)",
          fontSize: "16px",
          lineHeight: 1.2,
        }}
      >
        Remain $ {Math.round(estimatedRemain)}
      </span>
    </div>
  );

  const searchButton = (
    <button
      type="button"
      aria-label="Search"
      onClick={() => setSearchOpen((o) => !o)}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-card-background)] shadow-[var(--shadow-elevation-1)] transition-opacity active:opacity-80"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--color-charcoal)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
    </button>
  );

  const topSlot = searchOpen ? (
    <input
      type="search"
      placeholder="Search products..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      className="min-w-0 flex-1 rounded-full border-2 border-[var(--color-cloud-grey)] bg-[var(--color-card-background)] py-2 px-3 text-body outline-none focus:border-[var(--color-stone-grey)]"
      style={{ borderRadius: "var(--radius-pill)", fontSize: "16px" }}
      autoFocus
    />
  ) : (
    budgetPill
  );

  const rightSlot = searchOpen ? (
    <button
      type="button"
      aria-label="Close search"
      onClick={() => setSearchOpen(false)}
      className="shrink-0 text-body"
      style={{ color: "var(--color-charcoal)", fontSize: "16px" }}
    >
      Done
    </button>
  ) : (
    searchButton
  );

  return (
    <ScreenShell
      variant="bleed"
      title="What do we need today?"
      backHref="/listing/what-do-we-need"
      topSlot={topSlot}
      rightSlot={rightSlot}
      bleedTopOffset="lg"
    >
      <div className="flex flex-1 flex-col gap-6 min-h-0">
        <div
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1"
          style={{ scrollbarWidth: "none" }}
        >
          {categories.map((cat) => {
            const isActive = !isSearchMode && cat.key === effectiveCategory;
            const accent = CATEGORY_ACCENT[cat.key];
            return (
              <Link
                key={cat.key}
                href={`/listing/select-items?category=${cat.key}`}
                className="flex shrink-0 items-center gap-1.5 rounded-full border-2 py-2.5 px-4 transition-opacity active:opacity-80"
                style={{
                  borderRadius: "var(--radius-pill)",
                  borderColor: isActive ? accent : "var(--color-cloud-grey)",
                  backgroundColor: "var(--color-card-background)",
                  color: "var(--color-charcoal)",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                <span className="text-base" aria-hidden>
                  {CATEGORY_ICONS[cat.key]}
                </span>
                {cat.key === "treats" ? "Treats" : cat.label}
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-3 pb-32 flex-1 min-h-0">
          {items.map((item) => {
            const estPrice = getEstPrice(item);
            const isLocked = estPrice > estimatedRemain;
            const isSelected = selectedIds.has(item.id);
            const cardContent = (
              <>
                <span
                  className="block text-3xl leading-none mb-2"
                  aria-hidden
                >
                  {item.iconValue ?? "📦"}
                </span>
                <p
                  className="truncate text-body font-semibold leading-tight mb-0.5"
                  style={{ color: "var(--color-charcoal)" }}
                >
                  {item.name}
                </p>
                <p
                  className="text-sm leading-tight"
                  style={{ color: "var(--color-stone-grey)" }}
                >
                  ~${estPrice.toFixed(2)}
                </p>
              </>
            );
            if (isLocked) {
              return (
                <div
                  key={item.id}
                  className="flex min-h-[100px] flex-col items-center justify-center rounded-[16px] bg-[var(--color-soft-fill)] p-3 text-center opacity-70 cursor-not-allowed"
                >
                  {cardContent}
                  <span
                    className="mt-1 text-xs"
                    style={{ color: "var(--color-stone-grey)" }}
                  >
                    Locked
                  </span>
                </div>
              );
            }
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleOpenSheet(item)}
                className={`flex min-h-[100px] w-full flex-col items-center justify-center rounded-[16px] border p-3 text-center transition-opacity active:opacity-80 ${
                  isSelected
                    ? "border-2 bg-[rgba(13,167,72,0.08)] shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
                    : "border border-[var(--color-cloud-grey)] bg-[var(--color-card-background)] shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
                }`}
                style={
                  isSelected
                    ? { borderColor: "var(--color-green)" }
                    : undefined
                }
              >
                {cardContent}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="fixed bottom-0 left-0 right-0 z-10 flex justify-center px-6 pb-6 pt-3"
        style={{
          paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 24px)",
        }}
      >
        <button
          type="button"
          onClick={() => setShoppingListOpen(true)}
          className="primary-button text-button-label flex w-full max-w-[260px] items-center justify-between gap-3 px-6"
        >
          <span className="flex-1 text-center">View Shopping List</span>
          {selectedCount > 0 && (
            <span
              className="flex h-7 min-w-[28px] shrink-0 items-center justify-center rounded-full px-2 font-bold tabular-nums"
              style={{
                backgroundColor: "rgba(255,255,255,0.3)",
                fontSize: "14px",
                lineHeight: 1.2,
              }}
            >
              {selectedCount}
            </span>
          )}
        </button>
      </div>

      <ProductBottomSheet
        open={sheetOpen}
        onClose={handleCloseSheet}
        item={selectedItem}
        onAdd={handleAddToConsideration}
      />

      <ShoppingListModal
        open={shoppingListOpen}
        onClose={() => setShoppingListOpen(false)}
      />
    </ScreenShell>
  );
}

export default function SelectItemsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SelectItemsContent />
    </Suspense>
  );
}
