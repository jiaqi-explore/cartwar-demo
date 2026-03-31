"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { selectProgress, useTaskStore } from "@/stores/taskStore";

const GOAL_TITLE = "Go to the amusement park";

const COLLAPSE_MS = 3000;

const EASE = "cubic-bezier(0.33, 1, 0.68, 1)";

/**
 * Goal tab icon center: BottomTabBar uses px-6 (24×2) + 3×flex-1 + gap-4 (16×2).
 * Distance from viewport right to that center: 100vw/6 + 32px/3.
 * Link uses right:16px, so offset from card’s right edge to Goal center =
 * (viewport offset) − 16px. Triangle is 14px wide → wrapper `right` = offset − 7px.
 */
const TRIANGLE_ANCHOR_RIGHT = "max(1px, calc(100vw / 6 + 32px / 3 - 23px))";

/** Collapsed pill: min = max so width is stable; max-only was not a floor — content drove ~65px width. */
const COLLAPSED_CARD_WIDTH = "min(140px, calc(100vw - 32px))";

export function GoalFloatingProgress() {
  const progress = useTaskStore(selectProgress);
  const pct = Math.min(100, Math.max(0, Math.round(progress * 100)))+60;
  const barWidthPct = pct;
  const [entered, setEntered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);

  useEffect(() => {
    const enterId = requestAnimationFrame(() => {
      requestAnimationFrame(() => setEntered(true));
    });
    return () => cancelAnimationFrame(enterId);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setIsExpanded(false), COLLAPSE_MS);
    return () => clearTimeout(t);
  }, []);

  return (
    <Link
      href="/goal"
      className="fixed z-40 flex w-fit max-w-[min(300px,calc(100vw-32px))] flex-col items-end outline-none active:opacity-90"
      style={{
        right: 16,
        bottom: "calc(92px + env(safe-area-inset-bottom, 0px))",
      }}
      aria-label={`${GOAL_TITLE}. Goal progress ${pct} percent. Open Goal`}
    >
      <span
        className="inline-flex max-w-full flex-col items-stretch transition-all duration-300 ease-out"
        style={{
          opacity: entered ? 1 : 0,
          transform: entered ? "translateY(0)" : "translateY(8px)",
        }}
      >
        <span
          className="flex w-max max-w-full flex-col overflow-hidden bg-[var(--color-card-background)] shadow-[var(--shadow-elevation-1)] transition-[max-width,min-width,width,padding,border-radius] duration-500"
          style={{
            borderRadius: isExpanded ? "var(--radius-md)" : "var(--radius-pill)",
            maxWidth: isExpanded
              ? "min(300px, calc(100vw - 32px))"
              : COLLAPSED_CARD_WIDTH,
            minWidth: isExpanded ? 0 : COLLAPSED_CARD_WIDTH,
            width: isExpanded ? undefined : COLLAPSED_CARD_WIDTH,
            padding: isExpanded ? "12px 14px" : "8px 16px",
            transitionTimingFunction: EASE,
          }}
        >
          {/* Row 1: title (left) + % (right); collapsed: % centered */}
          <div
            className="flex w-full shrink-0 items-center gap-2"
            style={{
              justifyContent: isExpanded ? "space-between" : "center",
              minHeight: isExpanded ? 24 : 20,
              marginBottom: isExpanded ? 6 : 4,
              transition: `min-height 500ms ${EASE}, margin-bottom 500ms ${EASE}`,
            }}
          >
            <div
              className="min-w-0 overflow-hidden transition-[flex-grow,flex-basis,opacity,max-width] duration-500"
              style={{
                flex: isExpanded ? "1 1 0%" : "0 0 0",
                maxWidth: isExpanded ? "100%" : "0px",
                opacity: isExpanded ? 1 : 0,
                transitionTimingFunction: EASE,
                pointerEvents: isExpanded ? "auto" : "none",
              }}
            >
              <p className="truncate text-left text-[16px] font-semibold leading-none text-[var(--color-charcoal)]">
                {GOAL_TITLE}
              </p>
            </div>
            <span
              className="shrink-0 font-bold tabular-nums leading-none text-[var(--color-green)] transition-[font-size] duration-500"
              style={{
                fontSize: isExpanded ? "16px" : "16px",
                transitionTimingFunction: EASE,
              }}
            >
              {pct}%
            </span>
          </div>

          {/* Row 2: full-width progress bar */}
          <div
            className="w-full shrink-0 overflow-hidden rounded-full transition-[height] duration-500"
            style={{
              height: isExpanded ? 12 : 8,
              backgroundColor: "var(--color-cloud-grey)",
              transitionTimingFunction: EASE,
            }}
          >
            <div
              className="h-full min-w-0 rounded-full transition-[width] duration-500"
              style={{
                width: `${barWidthPct}%`,
                backgroundColor: "var(--color-green)",
                transitionTimingFunction: EASE,
              }}
            />
          </div>
        </span>
        {/* Triangle apex aligned with Goal tab center (see TRIANGLE_ANCHOR_RIGHT) */}
        <div
          className="pointer-events-none relative mt-[-1px] h-[7px] w-full shrink-0 overflow-visible"
          aria-hidden
        >
          <div
            className="absolute top-0 flex w-[14px] justify-center"
            style={{ right: TRIANGLE_ANCHOR_RIGHT }}
          >
            <span
              className="h-0 w-0 border-x-[7px] border-x-transparent border-t-[7px] border-t-[var(--color-card-background)] transition-opacity duration-500"
              style={{
                opacity: isExpanded ? 1 : 0.85,
                transitionTimingFunction: EASE,
              }}
            />
          </div>
        </div>
      </span>
    </Link>
  );
}
