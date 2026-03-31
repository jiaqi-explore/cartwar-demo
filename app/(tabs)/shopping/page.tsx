"use client";

import Image from "next/image";
import { ScreenShell } from "@/components/layout/ScreenShell";
import { useTaskStore } from "@/stores/taskStore";

export default function ShoppingHomePage() {
  const coins = useTaskStore((s) => s.user.coins);

  return (
    <div className="flex flex-col flex-1 gap-4">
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
        title="Great! Let&apos;s go scan items at the store!"
        primaryLabel="I&apos;m at the store"
        primaryHref="/shopping/budget"
        verticalAlign="top"
      >
        <div className="flex flex-col gap-4">
          <div className="flex justify-start">
            <Image
              src="/illustrations/shopping-home.png"
              alt=""
              width={300}
              height={200}
              className="h-[200px] w-auto object-contain"
              priority
            />
          </div>
        </div>
      </ScreenShell>
    </div>
  );
}
