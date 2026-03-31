"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useTaskStore } from "@/stores/taskStore";
import { ScreenShell } from "@/components/layout/ScreenShell";

const COIN_SIZE = 32;
const FLY_DURATION_MS = 800;
const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

type FlyingCoin = {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  delayMs: number;
};

function TaskMainContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const animateCoinItemId = searchParams.get("animateCoin");
  const currentTask = useTaskStore((s) => s.currentTask);
  const budget = useTaskStore((s) => s.budget);
  const user = useTaskStore((s) => s.user);
  const showCheckoutConfirm = useTaskStore((s) => s.ui.showCheckoutConfirm);
  const setShowCheckoutConfirm = useTaskStore(
    (s) => s.setShowCheckoutConfirm
  );

  const [flyingCoins, setFlyingCoins] = useState<FlyingCoin[]>([]);
  const [flyTrigger, setFlyTrigger] = useState(false);

  useEffect(() => {
    if (!animateCoinItemId || !currentTask) return;
    const startTimer = setTimeout(() => {
      const card = document.querySelector(
        `[data-item-id="${animateCoinItemId}"]`
      );
      const balance = document.querySelector("[data-coin-balance]");
      if (!card || !balance) {
        router.replace("/shopping/task");
        return;
      }
      const cardRect = card.getBoundingClientRect();
      const balanceRect = balance.getBoundingClientRect();
      const startX = cardRect.left + cardRect.width / 2 - COIN_SIZE / 2;
      const startY = cardRect.top + cardRect.height / 2 - COIN_SIZE / 2;
      const endX = balanceRect.left + balanceRect.width / 2 - COIN_SIZE / 2;
      const endY = balanceRect.top + balanceRect.height / 2 - COIN_SIZE / 2;
      setFlyingCoins([
        { id: 0, startX, startY, endX, endY, delayMs: 0 },
        { id: 1, startX, startY, endX, endY, delayMs: 80 },
        { id: 2, startX, startY, endX, endY, delayMs: 160 },
      ]);
      requestAnimationFrame(() => setFlyTrigger(true));
    }, 200);
    const endTimer = setTimeout(() => {
      setFlyingCoins([]);
      setFlyTrigger(false);
      router.replace("/shopping/task");
    }, 200 + FLY_DURATION_MS + 160 + 80);
    return () => {
      clearTimeout(startTimer);
      clearTimeout(endTimer);
    };
  }, [animateCoinItemId, currentTask, router]);

  const remain = Math.max(0, budget.limit - budget.spent);
  const progress =
    budget.limit > 0 ? Math.min(1, Math.max(0, remain / budget.limit)) : 0;
  const barFillPercent = progress * 100;
  const displayFillPercent = progress > 0 ? Math.max(barFillPercent, 25) : 25;
  const barColor =
    progress < 0.5 ? "var(--color-tangerine)" : "var(--color-green)";
  const budgetLabel =
    barFillPercent < 50
      ? `$${remain.toFixed(2)} / ${budget.limit.toFixed(0)}`
      : `Budget $${remain.toFixed(2)} / ${budget.limit.toFixed(0)}`;

  if (!currentTask) {
    return (
      <ScreenShell
        variant="card"
        title="Task"
        backHref="/shopping/budget"
        primaryLabel="Our Budget"
        primaryHref="/listing/set-budget "
        verticalAlign="top"
      >
        <p className="text-body text-body-secondary text-center">
          No active task. Start from Listing to create a shopping list.
        </p>
      </ScreenShell>
    );
  }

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
          data-coin-balance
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
              {user.coins}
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

      <ScreenShell variant="bleed" bleedTopOffset="sm">
        <div className="flex h-full flex-col">
          <p className="text-body-heading text-body-secondary text-center">
            Click to take a scan
          </p>

          <div className="mt-4">
            <div
              className="mt-2 h-6 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: "var(--color-soft-fill)" }}
            >
              <div
                className="flex h-full items-center justify-center rounded-full px-3"
                style={{
                  width: `${Math.round(displayFillPercent)}%`,
                  backgroundColor: barColor,
                }}
              >
                <span
                  className="text-white font-bold tabular-nums whitespace-nowrap"
                  style={{
                    fontSize: "14px",
                    lineHeight: 1.2,
                    fontFamily: "var(--font-nunito)",
                  }}
                >
                  {budgetLabel}
                </span>
              </div>
            </div>
            <div className="mt-1 flex justify-end">
              <p className="text-body-sm text-body-secondary">
                +Tax ${budget.tax.toFixed(0)}
              </p>
            </div>
          </div>

          <div className="mt-6 min-h-0 flex-1 overflow-auto pb-32">
            <div className="grid grid-cols-3 gap-3">
              {currentTask.items.map((item) => {
                const isScanned = item.status === "scanned";
                const scannedPrice =
                  item.finalPrice != null ? `$${item.finalPrice.toFixed(2)}` : "";
                return (
                  <Link
                    key={item.id}
                    data-item-id={item.id}
                    href={isScanned ? "#" : `/shopping/scan?itemId=${item.id}`}
                    className={`relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden rounded-[16px] p-3 text-center transition-opacity active:opacity-80 ${
                      isScanned
                        ? "bg-[var(--color-soft-fill)]"
                        : "bg-[var(--color-card-background)]"
                    }`}
                    onClick={(e) => isScanned && e.preventDefault()}
                    style={{
                      boxShadow: isScanned ? undefined : "var(--shadow-elevation-1)",
                    }}
                  >
                    {isScanned ? (
                      <>
                        {item.imageUrl ? (
                          <Image
                            src={item.imageUrl}
                            alt=""
                            fill
                            className="object-cover"
                            sizes="(max-width: 480px) 33vw, 160px"
                          />
                        ) : null}
                        <div
                          className="absolute inset-0"
                          style={{
                            backgroundColor: item.imageUrl
                              ? "rgba(0,0,0,0.60)"
                              : "rgba(0,0,0,0.18)",
                          }}
                          aria-hidden
                        />
                        <div className="relative z-10 flex h-full w-full flex-col items-center justify-between pt-5 pb-2">
                          <div
                            className="font-bold tabular-nums mt-1"
                            style={{
                              color: "white",
                              fontSize: "18px",
                              lineHeight: 1.2,
                              fontFamily: "var(--font-nunito)",
                            }}
                          >
                            {scannedPrice}
                          </div>
                          <div
                            className="max-w-full truncate px-3 py-1 mb-0"
                            style={{
                              backgroundColor: "#f9f9f9",
                              borderRadius: "var(--radius-pill)",
                              color: "var(--color-charcoal)",
                              fontSize: "12px",
                              lineHeight: 1.5,
                              fontFamily: "var(--font-nunito)",
                              fontWeight: 700,
                            }}
                          >
                            {item.name}
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex h-full w-full flex-col items-center justify-center pt-2">
                          <span
                            className="block text-3xl leading-none mb-2"
                            aria-hidden
                          >
                            {item.iconValue ?? "📦"}
                          </span>
                          <p
                            className="truncate text-body font-semibold leading-tight w-full"
                            style={{ color: "var(--color-charcoal)" }}
                          >
                            {item.name}
                          </p>
                        </div>
                      </>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </ScreenShell>

      <div
        className="fixed bottom-0 left-0 right-0 z-10 flex justify-center px-6 pb-6 pt-3"
        style={{
          paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 24px)",
        }}
      >
        <div className="flex w-full max-w-[420px] gap-4">
          <button
            type="button"
            className="flex-1 py-3 border border-[var(--color-cloud-grey)] bg-[var(--color-card-background)] text-body text-body-secondary transition-opacity active:opacity-80"
            style={{ borderRadius: "var(--radius-pill)" }}
          >
            Have Question?
          </button>
          <button
            type="button"
            className="flex-1 py-3 border border-[var(--color-cloud-grey)] bg-[var(--color-card-background)] text-body text-body-secondary transition-opacity active:opacity-80"
            style={{ borderRadius: "var(--radius-pill)" }}          
          >
            Change list
          </button>
        </div>
      </div>

      {flyingCoins.map((coin) => (
        <div
          key={coin.id}
          className="pointer-events-none"
          style={{
            position: "fixed",
            left: flyTrigger ? coin.endX : coin.startX,
            top: flyTrigger ? coin.endY : coin.startY,
            width: COIN_SIZE,
            height: COIN_SIZE,
            zIndex: 50,
            transition: `left ${FLY_DURATION_MS}ms ${EASING}, top ${FLY_DURATION_MS}ms ${EASING}, transform ${FLY_DURATION_MS}ms ${EASING}, opacity ${FLY_DURATION_MS}ms ${EASING}`,
            transitionDelay: `${coin.delayMs}ms`,
            transform: flyTrigger ? "scale(0.5)" : "scale(1.2)",
            opacity: flyTrigger ? 0 : 1,
          }}
          aria-hidden
        >
          <Image
            src="/illustrations/gold.png"
            alt=""
            width={COIN_SIZE}
            height={COIN_SIZE}
            className="h-full w-full object-contain"
          />
        </div>
      ))}

      {showCheckoutConfirm && (
        <div
          className="fixed inset-0 z-10 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.25)" }}
        >
          <div
            className="w-full max-w-sm rounded-[32px] p-6 bg-white"
            style={{ boxShadow: "var(--shadow-elevation-2)" }}
          >
            <h2 className="text-screen-title text-2xl mb-2">All done!</h2>
            <p className="text-body text-body-secondary mb-6">
              You scanned everything on your list. Are you ready to check out?
            </p>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                className="primary-button text-button-label w-full"
                onClick={() => {
                  setShowCheckoutConfirm(false);
                  router.push("/shopping/congratulations");
                }}
              >
                Yes, check out
              </button>
              <button
                type="button"
                className="py-3 rounded-[16px] border border-[var(--color-cloud-grey)] text-body"
                onClick={() => {
                  setShowCheckoutConfirm(false);
                  router.push("/listing/view-shopping-list");
                }}
              >
                Edit list
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TaskMainPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <TaskMainContent />
    </Suspense>
  );
}
