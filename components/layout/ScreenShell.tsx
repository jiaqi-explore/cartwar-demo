import Link from "next/link";
import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";

export type ScreenShellVariant = "card" | "bleed";

/** Card vertical placement in available area. Only applies when variant="card". */
export type CardVerticalAlign = "top" | "center";

/** Spacing between card top edge and title. Uses design-system scale (8/16/24px). */
export type TitleTopSpacing = "sm" | "md" | "lg";

/** Bleed only: top offset for main content area. Design-system scale (8/16/24px). */
export type BleedTopOffset = "sm" | "md" | "lg";

/** Card only: corner radius. Uses globals.css tokens (--radius-lg, --radius-md, --radius-pill). */
export type CardRadius = "lg" | "md" | "pill";

const TITLE_TOP_SPACING_MAP: Record<TitleTopSpacing, string> = {
  sm: "pt-2",  /* 8px */
  md: "pt-4",  /* 16px */
  lg: "pt-6",  /* 24px */
};

const BLEED_TOP_OFFSET_MAP: Record<BleedTopOffset, string> = {
  sm: "mt-2",  /* 8px gap above bleed surface */
  md: "mt-4",  /* 16px gap above bleed surface */
  lg: "mt-6",  /* 24px gap above bleed surface */
};

const CARD_RADIUS_MAP: Record<CardRadius, string> = {
  lg: "rounded-[var(--radius-lg)]",
  md: "rounded-[var(--radius-md)]",
  pill: "rounded-[var(--radius-pill)]",
};

export type ScreenShellProps = {
  variant: ScreenShellVariant;
  title?: string;
  children: ReactNode;
  backHref?: string;
  topSlot?: ReactNode;
  /** Right-side header action (e.g. search icon, Done). Empty placeholder when omitted so center stays centered. */
  rightSlot?: ReactNode;
  primaryLabel?: string;
  primaryHref?: string;
  primaryAction?: ReactNode;
  ctaPlacement?: "inside" | "sticky";
  secondaryActions?: ReactNode;
  /** Card only: vertical placement. Default "center" for step screens. */
  verticalAlign?: CardVerticalAlign;
  /** Card only: spacing between card top and title. Design-system scale. */
  titleTopSpacing?: TitleTopSpacing;
  /** Bleed only: top offset for main content. Default "md". */
  bleedTopOffset?: BleedTopOffset;
  /** Card only: corner radius from globals.css tokens. Default "lg". */
  cardRadius?: CardRadius;
};

export function ScreenShell({
  variant,
  title,
  children,
  backHref,
  topSlot,
  rightSlot,
  primaryLabel,
  primaryHref,
  primaryAction,
  ctaPlacement = variant === "card" ? "inside" : "sticky",
  secondaryActions,
  verticalAlign = "center",
  titleTopSpacing = "md",
  bleedTopOffset = "md",
  cardRadius = "lg",
}: ScreenShellProps) {
  const showHeader = backHref || topSlot || rightSlot;
  const showPrimary =
    (primaryLabel && primaryHref) || primaryAction;

  const backLink = backHref ? (
    <Link
      href={backHref}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-card-background)] shadow-[var(--shadow-elevation-1)] transition-transform duration-[120ms] ease-out active:scale-[0.98]"
      aria-label="Back"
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
        aria-hidden
      >
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </svg>
    </Link>
  ) : null;

  const headerRow = (
    <div className="grid w-full grid-cols-[48px_1fr_48px] items-center gap-2 pl-6 pr-4 pt-6">
      <div className="flex min-w-0 justify-start">{backLink}</div>
      <div className="flex min-w-0 justify-center">{topSlot ?? null}</div>
      <div className="flex min-w-0 justify-end">{rightSlot ?? null}</div>
    </div>
  );

  const primaryCta =
    primaryAction ??
    (primaryLabel && primaryHref ? (
      <Link
        href={primaryHref}
        className="primary-button text-button-label inline-flex justify-center w-full"
      >
        {primaryLabel}
      </Link>
    ) : null);

  if (variant === "card") {
    const cardContent = (
      <Card className={`mx-4 mt-4 mb-6 flex flex-col gap-6 ${CARD_RADIUS_MAP[cardRadius]}`}>
        <div
          className={`flex flex-col gap-6 ${title ? TITLE_TOP_SPACING_MAP[titleTopSpacing] : ""}`}
        >
          {title && <h1 className="text-screen-title text-center">{title}</h1>}
          {children && <div>{children}</div>}
          {ctaPlacement === "inside" && (showPrimary || secondaryActions) && (
            <div className="flex flex-col gap-3">
              {primaryCta}
              {secondaryActions}
            </div>
          )}
        </div>
      </Card>
    );

    return (
      <div className="flex flex-1 flex-col">
        {showHeader && headerRow}
        {verticalAlign === "center" ? (
          <>
            <div className="min-h-0 flex-1" aria-hidden />
            {cardContent}
            <div className="min-h-0 flex-[1.4]" aria-hidden />
          </>
        ) : (
          <div className="min-h-0 flex-1 pt-6">{cardContent}</div>
        )}
      </div>
    );
  }

  // variant === "bleed"
  const bleedTopClass = BLEED_TOP_OFFSET_MAP[bleedTopOffset];
  return (
    <div className="flex flex-1 flex-col">
      {showHeader && headerRow}
      <div
        className={`min-h-0 flex-1 rounded-t-[var(--radius-lg)] bg-[var(--color-card-background)] pt-6 shadow-[var(--shadow-elevation-2)] ${bleedTopClass}`}
      >
        <div className="flex h-full flex-col px-4 pb-0">
          {title && (
            <h1 className="text-screen-title mb-4 text-center">{title}</h1>
          )}
          <div className="min-h-0 flex-1">{children}</div>
          {ctaPlacement === "sticky" && (showPrimary || secondaryActions) && (
            <div className="sticky bottom-0 mt-4 flex flex-col gap-3 bg-[var(--color-card-background)] pt-3">
              {primaryCta}
              {secondaryActions}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
