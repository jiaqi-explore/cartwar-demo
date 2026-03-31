"use client";

import Image from "next/image";
import Link from "next/link";
import { GoalFloatingProgress } from "@/components/goal/GoalFloatingProgress";
import { useTaskStore } from "@/stores/taskStore";
import { ScreenShell } from "@/components/layout/ScreenShell";

export default function ListingHomePage() {
  const coins = useTaskStore((s) => s.user.coins);

  return (
    <div className="flex flex-col gap-4 pb-16">
      <header className="flex items-center justify-between gap-3 px-4 pt-2">
        <div
          className="flex items-center gap-3 rounded-full bg-[var(--color-card-background)] py-2 pl-2 pr-4 shadow-[var(--shadow-elevation-1)]"
          style={{ borderRadius: "var(--radius-pill)" }}
        >
          <Image
            src="/illustrations/3d_avata.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 rounded-full object-cover"
          />
          <span
            className="font-semibold"
            style={{
              color: "var(--color-charcoal)",
              fontSize: "16px",
              lineHeight: 1.2,
            }}
          >
            Mick
          </span>
        </div>
        <div
          className="flex items-center gap-3 rounded-full bg-[var(--color-card-background)] py-2 pl-2 pr-3 shadow-[var(--shadow-elevation-1)]"
          style={{
            borderRadius: "var(--radius-pill)",
            minWidth: "80px",
          }}
        >
          <div className="flex items-center gap-2">
            <Image
              src="/illustrations/gold.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 object-contain"
            />
            <span
              className="font-semibold tabular-nums"
              style={{
                color: "var(--color-charcoal)",
                fontSize: "16px",
                lineHeight: 1.2,
              }}
            >
              {coins}
            </span>
          </div>
          <button
            type="button"
            aria-label="Notifications"
            className="flex h-6 w-6 shrink-0 items-center justify-center transition-opacity active:opacity-80"
            style={{ color: "var(--color-charcoal)" }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>
        </div>
      </header>

      <ScreenShell
        variant="card"
        title="Set family shopping list"
        primaryLabel="Listing"
        primaryHref="/listing/set-budget"
        verticalAlign="top"
      >
        <div className="flex justify-start">
          <Image
            src="/illustrations/listing-home.png"
            alt=""
            width={300}
            height={240}
            className="h-[240px] w-auto object-contain"
            priority
          />
        </div>
      </ScreenShell>

      <div className="mt-2 flex gap-3 px-4">
        <Link
          href="/goal"
          className="flex flex-1 flex-col items-center gap-2 rounded-[var(--radius-lg)] bg-[var(--color-card-background)] p-4 text-center shadow-[var(--shadow-elevation-1)] transition-opacity active:opacity-80"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--color-charcoal)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0"
            aria-hidden
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          <span
            className="text-body font-semibold"
            style={{ color: "var(--color-charcoal)" }}
          >
            History
          </span>
        </Link>
        <Link
          href="/listing/select-items?openList=true"
          className="flex flex-1 flex-col items-center gap-2 rounded-[var(--radius-lg)] bg-[var(--color-card-background)] p-4 text-center shadow-[var(--shadow-elevation-1)] transition-opacity active:opacity-80"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--color-charcoal)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0"
            aria-hidden
          >
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          <span
            className="text-body font-semibold"
            style={{ color: "var(--color-charcoal)" }}
          >
            Edit Listing
          </span>
        </Link>
      </div>

      <GoalFloatingProgress />
    </div>
  );
}
