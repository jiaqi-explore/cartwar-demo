"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useTaskStore,
  selectTotalSavings,
  selectStillNeeded,
  selectProgress,
} from "@/stores/taskStore";
import { Card } from "@/components/ui/Card";

const GOAL_TITLE = "Go to the amusement park";

const WEEKLY_SAVINGS_MOCK = [
  { day: "Mon", value: 7 },
  { day: "Tue", value: -3 },
  { day: "Wed", value: 14 },
  { day: "Thu", value: 0 },
  { day: "Fri", value: 1 },
  { day: "Sat", value: -5 },
  { day: "Sun", value: 7 },
] as const;

const ACHIEVEMENTS_MOCK = [
  {
    title: "Super Saver Family",
    subtitle: "3 weeks streak of meeting budget goals!",
    icon: "🏆",
  },
] as const;

export default function GoalPage() {
  const coins = useTaskStore((s) => s.user.coins);
  const targetAmount = useTaskStore((s) => s.goal.targetAmount);
  const totalSavings = useTaskStore(selectTotalSavings);
  const stillNeeded = useTaskStore(selectStillNeeded);
  const progress = useTaskStore(selectProgress);

  const displayTarget = targetAmount > 0 ? targetAmount : 500;
  const displaySavings = targetAmount > 0 ? totalSavings : 346;
  const displayNeeded = targetAmount > 0 ? stillNeeded : 154;
  const displayProgress = targetAmount > 0 ? progress : 346 / 500;
  const maxBarValue = Math.max(...WEEKLY_SAVINGS_MOCK.map((d) => Math.abs(d.value)), 1);

  return (
    <div className="flex flex-1 flex-col gap-4 pb-4">
      {/* Header: same pattern as Listing homepage */}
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

      <div className="flex flex-1 flex-col gap-4 px-4">
        {/* Goal summary card */}
        <Card className="flex flex-col gap-4 p-5" style={{ borderRadius: "var(--radius-md)" }}>
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-screen-title-md text-center text-[var(--color-charcoal)]">
              {GOAL_TITLE}
            </h2>
            <Link
              href="/goal/edit"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-opacity active:opacity-80"
              aria-label="Edit goal"
              style={{ color: "var(--color-charcoal)" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[14px] bg-[#f3f3f3] p-3">
              <p className="text-[15px] font-medium text-[var(--color-charcoal)]">Total savings</p>
              <p className="text-xl font-bold tabular-nums" style={{ color: "var(--color-green)" }}>
                ${displaySavings.toFixed(0)}
              </p>
            </div>
            <div className="rounded-[14px] bg-[#f3f3f3] p-3">
              <p className="text-[15px] font-medium text-[var(--color-charcoal)]">Still needed</p>
              <p className="text-xl font-bold tabular-nums" style={{ color: "var(--color-tangerine)" }}>
                ${displayNeeded.toFixed(0)}
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <div
              className="h-3 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: "var(--color-cloud-grey)" }}
            >
              <div
                className="h-full rounded-full transition-[width] duration-300"
                style={{
                  width: `${Math.min(100, displayProgress * 100)}%`,
                  backgroundColor: "var(--color-green)",
                }}
              />
            </div>
          </div>
        </Card>

        {/* Weekly savings card */}
        <Card className="flex flex-col gap-4 p-5" style={{ borderRadius: "var(--radius-md)" }}>
          <h2 className="text-screen-title-sm  text-left text-[var(--color-charcoal)]">
            Weekly savings
          </h2>
          <div className="flex items-end justify-between gap-3">
            {WEEKLY_SAVINGS_MOCK.map(({ day, value }) => (
              <div key={day} className="flex flex-1 flex-col items-center gap-1.5">
                <span className="text-xs font-medium tabular-nums text-[var(--color-charcoal)]">
                  {value > 0 ? `$${value}` : value < 0 ? `-$${Math.abs(value)}` : "$0"}
                </span>
                <div
                  className="mx-auto w-5 min-h-[4px] rounded-t"
                  style={{
                    height: `${(Math.abs(value) / maxBarValue) * 48 + 4}px`,
                    backgroundColor: value > 0 ? "var(--color-green)" : value < 0 ? "#dc2626" : "var(--color-cloud-grey)",
                  }}
                />
                <span className="text-xs text-[var(--color-stone-grey)]">{day}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Family Achievements card */}
        <Card className="flex flex-col gap-4 p-5" style={{ borderRadius: "var(--radius-md)" }}>
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-screen-title-sm text-left text-[var(--color-charcoal)]">
              Family Achievements
            </h2>
            <Link
              href="/goal/achievements"
              className="text-body font-semibold transition-opacity active:opacity-80"
              style={{ color: "var(--color-tangerine)" }}
            >
              See more
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {ACHIEVEMENTS_MOCK.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-[16px] bg-[var(--color-soft-fill)] p-3"
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-card-background)] text-lg"
                  aria-hidden
                >
                  {item.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-[var(--color-charcoal)]">
                    {item.title}
                  </p>
                  <p className="text-body-secondary text-sm">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
