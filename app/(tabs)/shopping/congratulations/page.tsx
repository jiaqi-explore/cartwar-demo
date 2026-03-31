"use client";

import { useRouter } from "next/navigation";
import { useMemo } from "react";
import Image from "next/image";
import { useTaskStore } from "@/stores/taskStore";
import { ScreenShell } from "@/components/layout/ScreenShell";

export default function CongratulationsPage() {
  const router = useRouter();
  const currentTask = useTaskStore((s) => s.currentTask);
  const finalizeTaskAndGoGoal = useTaskStore((s) => s.finalizeTaskAndGoGoal);

  const { saving, vegetableCount } = useMemo(() => {
    if (!currentTask?.items.length) {
      return { saving: 0, vegetableCount: 0 };
    }
    let est = 0;
    let actual = 0;
    let veggies = 0;
    for (const i of currentTask.items) {
      const qty = i.quantity ?? 1;
      est += (i.estPrice ?? 0) * qty;
      actual += (i.finalPrice ?? 0) * qty;
      if (i.id.startsWith("veg_")) veggies++;
    }
    return {
      saving: Math.max(0, est - actual),
      vegetableCount: veggies,
    };
  }, [currentTask]);

  const handleCheckout = () => {
    finalizeTaskAndGoGoal();
    router.push("/goal");
  };

  const iceCreamEquiv = saving > 0 ? Math.floor(saving / 4) : 0;

  return (
    <ScreenShell
      variant="card"
      verticalAlign="center"
      primaryAction={
        <button
          type="button"
          className="primary-button text-button-label w-full"
          onClick={handleCheckout}
        >
          Check-out
        </button>
      }
    >
      <div className="flex flex-col items-center gap-5">
        <Image
          src="/illustrations/congrats.png"
          alt=""
          width={280}
          height={160}
          className="h-auto w-[260px] object-contain"
          priority
        />

        <h1 className="text-screen-title text-center leading-[var(--lh-title)]">
          Congratulations on
          <br />
          saving
        </h1>

        <div
          className="font-bold tabular-nums text-center"
          style={{
            color: "var(--color-green)",
            fontSize: "44px",
            lineHeight: 1.1,
            fontFamily: "var(--font-nunito)",
          }}
        >
          ${saving.toFixed(2)}
        </div>

        <div
          className="w-full flex items-center gap-4 px-4 py-3"
          style={{
            backgroundColor: "var(--color-soft-fill)",
            borderRadius: "var(--radius-lg)",
          }}
        >
          <Image
            src="/illustrations/achieve.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 shrink-0 object-contain"
          />
          <p className="text-body text-body-secondary leading-snug">
            Equivalent to{" "}
            <span style={{ color: "var(--color-green)", fontWeight: 800 }}>
              {Math.max(0, iceCreamEquiv)}
            </span>{" "}
            ice creams
          </p>
          <span className="ml-auto h-8 w-8 shrink-0 rounded-full bg-white/70" aria-hidden />
        </div>

        <div
          className="w-full flex items-start gap-4 px-4 py-3"
          style={{
            backgroundColor: "var(--color-soft-fill)",
            borderRadius: "var(--radius-lg)",
          }}
        >
          <Image
            src="/illustrations/achieve.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 shrink-0 object-contain"
          />
          <p className="text-body text-body-secondary leading-snug">
            You picked{" "}
            <span style={{ color: "var(--color-green)", fontWeight: 800 }}>
              {Math.max(0, vegetableCount)}
            </span>{" "}
            vegetables this time. <br />
            Extra healthy!
          </p>
        </div>
      </div>
    </ScreenShell>
  );
}
