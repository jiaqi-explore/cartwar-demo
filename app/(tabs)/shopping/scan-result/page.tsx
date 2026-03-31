"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { useTaskStore } from "@/stores/taskStore";
import { getItemById, getEstPrice } from "@/lib/catalog";
import { ScreenShell } from "@/components/layout/ScreenShell";

function ScanResultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const itemId = searchParams.get("itemId") ?? "";
  const priceParam = searchParams.get("price");
  const price = (priceParam && !Number.isNaN(Number(priceParam)))
    ? Number(priceParam)
    : 0;

  const currentTask = useTaskStore((s) => s.currentTask);
  const scanItem = useTaskStore((s) => s.scanItem);
  const checkCompletion = useTaskStore((s) => s.checkCompletion);
  const setShowCheckoutConfirm = useTaskStore(
    (s) => s.setShowCheckoutConfirm
  );

  const taskItem = useMemo(
    () => currentTask?.items.find((i) => i.id === itemId),
    [currentTask, itemId]
  );
  const catalogItem = useMemo(() => getItemById(itemId), [itemId]);
  const estPrice = useMemo(() => {
    if (taskItem?.estPrice != null) return taskItem.estPrice;
    if (catalogItem) return getEstPrice(catalogItem);
    return 0;
  }, [taskItem, catalogItem]);

  const delta = price - estPrice;
  const quantity = taskItem?.quantity ?? 1;
  const weightLabel = "110 g";

  const handleContinue = () => {
    scanItem({ itemId, finalPrice: price, quantity });
    const taskPath = `/shopping/task?animateCoin=${encodeURIComponent(itemId)}`;
    if (checkCompletion()) {
      setShowCheckoutConfirm(true);
      router.push(taskPath);
    } else {
      router.push(taskPath);
    }
  };

  const handleRescan = () => {
    router.push(`/shopping/scan?itemId=${encodeURIComponent(itemId)}`);
  };

  return (
    <ScreenShell
      variant="card"
      title="Successfully scan!"
      backHref="/shopping/task"
      verticalAlign="top"
      primaryAction={
        <button
          type="button"
          onClick={handleContinue}
          className="primary-button text-button-label w-full"
        >
          Continue
        </button>
      }
    >
      <div className="flex flex-col gap-5">
        <div className="relative w-full">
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
              sizes="(max-width: 480px) 80vw, 360px"
            />
          </div>

          <div
            className="absolute -top-3 right-3 flex items-center gap-2 px-3 py-2"
            style={{
              borderRadius: "9999px",
              backgroundColor: "var(--color-tangerine)",
              boxShadow: "var(--shadow-elevation-1)",
            }}
          >
            <span aria-hidden>🪙</span>
            <span
              className="font-bold tabular-nums"
              style={{
                color: "white",
                fontSize: "14px",
                lineHeight: 1.2,
                fontFamily: "var(--font-nunito)",
              }}
            >
              +6
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-body-secondary">Price</span>
          <div
            className="px-4 py-2"
            style={{
              backgroundColor: "var(--color-soft-fill)",
              borderRadius: "var(--radius-pill)",
              minWidth: "120px",
              textAlign: "center",
            }}
          >
            <span className="text-body-lg font-semibold tabular-nums">
              ${price.toFixed(2)}
            </span>
          </div>
          <div
            className="flex items-center gap-2 px-3 py-2"
            style={{
              backgroundColor: "var(--color-soft-fill)",
              borderRadius: "var(--radius-pill)",
            }}
          >
            <span className="text-body-secondary text-body-lg">pc</span>
            <span className="text-body-lg font-semibold tabular-nums">
              {quantity}
            </span>
          </div>
        </div>

        

        <div className="flex items-center justify-between gap-3">
          <span className="text-body-secondary">Weight</span>
          <div
            className="px-4 py-2"
            style={{
              backgroundColor: "var(--color-soft-fill)",
              borderRadius: "var(--radius-pill)",
              minWidth: "120px",
              textAlign: "center",
            }}
          >
            <span className="text-body-lg tabular-nums">
              {weightLabel}
            </span>
          </div>
          <span className="w-[72px]" aria-hidden />
        </div>

        {estPrice > 0 ? (
          <p className="text-body font-semibold text-center">
            <span
              style={{
                color:
                  delta > 0
                    ? "var(--color-tangerine)"
                    : delta < 0
                      ? "var(--color-green)"
                      : "var(--color-charcoal)",
              }}
            >
              {delta > 0 ? "+" : ""}
              ${delta.toFixed(2)}
            </span>{" "}
            <span className="text-body-secondary">from estimate</span>
          </p>
        ) : null}

        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={handleRescan}
            className="px-6 py-2 text-body-lg transition-opacity active:opacity-80"
            style={{
              borderRadius: "var(--radius-pill)",
              backgroundColor: "white",
              boxShadow: "var(--shadow-elevation-1)",
              border: "1px solid var(--color-cloud-grey)",
            }}
          >
            Rescan
          </button>
        </div>
      </div>
    </ScreenShell>
  );
}

export default function ScanResultPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ScanResultContent />
    </Suspense>
  );
}
