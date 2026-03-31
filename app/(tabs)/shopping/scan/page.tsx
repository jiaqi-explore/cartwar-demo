"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { useTaskStore } from "@/stores/taskStore";
import { getItemById } from "@/lib/catalog";
import { ScreenShell } from "@/components/layout/ScreenShell";

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function ScanContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const itemId = searchParams.get("itemId") ?? "";
  const currentTask = useTaskStore((s) => s.currentTask);
  const [scanning, setScanning] = useState(false);

  const item = useMemo(() => {
    const taskItem = currentTask?.items.find((i) => i.id === itemId);
    if (taskItem) return taskItem;
    const catalogItem = getItemById(itemId);
    if (catalogItem)
      return {
        id: catalogItem.id,
        name: catalogItem.name,
        iconValue: catalogItem.iconValue,
        minPrice: catalogItem.minPrice,
        maxPrice: catalogItem.maxPrice,
      };
    return null;
  }, [currentTask, itemId]);

  const handleScanComplete = () => {
    if (!item || scanning) return;
    setScanning(true);
    const min = "minPrice" in item && item.minPrice != null ? item.minPrice : 0;
    const max = "maxPrice" in item && item.maxPrice != null ? item.maxPrice : min + 1;
    const price = Math.round(randomBetween(min, max) * 100) / 100;
    router.push(`/shopping/scan-result?itemId=${encodeURIComponent(itemId)}&price=${price}`);
  };

  if (!item) {
    return (
      <ScreenShell
        variant="card"
        title="Scan for"
        backHref="/shopping/task"
        verticalAlign="top"
      >
        <p className="text-body-secondary text-center">Item not found.</p>
      </ScreenShell>
    );
  }

  return (
    <ScreenShell variant="card" title="Scan for" backHref="/shopping/task" verticalAlign="top">
      <div className="flex flex-col items-center gap-5">
        <p className="text-body text-body-secondary text-center">
          Scan the price tag to score points
        </p>

        <div className="w-full max-w-[320px]">
          <div
            className="relative w-full overflow-hidden"
            style={{
              backgroundColor: "var(--color-soft-fill)",
              borderRadius: "var(--radius-lg)",
              aspectRatio: "4 / 3",
            }}
          >
            <Image
              src="/illustrations/item example.png"
              alt=""
              fill
              className="object-cover"
              priority
              sizes="(max-width: 480px) 80vw, 320px"
            />
          </div>
        </div>

        <div
          className="text-center"
          style={{
            fontFamily: "var(--font-fredoka)",
            fontSize: "24px",
            lineHeight: "var(--lh-title)",
            color: "var(--color-charcoal)",
            fontWeight: 500,
          }}
        >
          {item.name}
        </div>

        <button
          type="button"
          aria-label="Hold to scan"
          className="flex items-center justify-center transition-transform duration-[120ms] ease-out active:scale-[0.98] disabled:opacity-70"
          style={{
            width: "84px",
            height: "84px",
            borderRadius: "9999px",
            backgroundColor: "var(--color-tangerine)",
          }}
          onClick={handleScanComplete}
          disabled={scanning}
        >
          <Image src="/icons/hold.svg" alt="" width={36} height={36} />
        </button>

        <p className="text-body text-body-secondary text-center">Hold to Scan</p>
      </div>
    </ScreenShell>
  );
}

export default function ScanPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ScanContent />
    </Suspense>
  );
}
