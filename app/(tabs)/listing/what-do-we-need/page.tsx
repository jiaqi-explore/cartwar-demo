"use client";

import Link from "next/link";
import { useTaskStore, selectListingBudgetLimit } from "@/stores/taskStore";
import { getCategories } from "@/lib/catalog";
import type { CategoryKey } from "@/lib/catalog";
import { ScreenShell } from "@/components/layout/ScreenShell";

const CATEGORY_ICONS: Record<CategoryKey, string> = {
  vegetables: "🥬",
  fruit: "🍎",
  protein: "🥩",
  staples: "🍞",
  dairy: "🥛",
  treats: "🍪",
};

function CategoryRow({
  categoryKey,
  label,
}: {
  categoryKey: CategoryKey;
  label: string;
}) {
  const displayLabel =
    categoryKey === "treats" ? "Treats (limited)" : label;

  return (
    <Link
      href={`/listing/select-items?category=${categoryKey}`}
      className="flex w-full items-center gap-4 border border-[var(--color-cloud-grey)] bg-[var(--color-card-background)] py-3 pl-4 pr-4 text-left transition-opacity active:opacity-80"
      style={{
        boxShadow: "var(--shadow-elevation-1)",
        borderRadius: "var(--radius-pill)",
      }}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center text-xl" aria-hidden>
        {CATEGORY_ICONS[categoryKey]}
      </span>
      <span
        className="flex-1 font-semibold"
        style={{
          color: "var(--color-charcoal)",
          fontSize: "16px",
          lineHeight: 1.2,
        }}
      >
        {displayLabel}
      </span>
    </Link>
  );
}

export default function WhatDoWeNeedTodayPage() {
  const categories = getCategories();
  const budgetLimit = useTaskStore(selectListingBudgetLimit);

  return (
    <ScreenShell
      variant="card"
      title="What do we need today?"
      backHref="/listing/join-planning"
      topSlot={
        <div
          className="rounded-full border border-[var(--color-cloud-grey)] bg-[var(--color-card-background)] py-2 px-4"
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
            Budget  $ {budgetLimit}
          </span>
        </div>
      }
      verticalAlign="top"
    >
      <div className="flex w-full flex-col gap-3">
        {categories.map((cat) => (
          <CategoryRow
            key={cat.key}
            categoryKey={cat.key}
            label={cat.label}
          />
        ))}
      </div>
    </ScreenShell>
  );
}
