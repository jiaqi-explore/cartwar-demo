"use client";

import Image from "next/image";
import { ScreenShell } from "@/components/layout/ScreenShell";

export default function JoinPlanningReminderPage() {
  return (
    <ScreenShell
      variant="card"
      title="Let your child join the planning!"
      backHref="/listing/set-budget"
      primaryLabel="Sure!"
      primaryHref="/listing/what-do-we-need"
    >
      <div className="flex justify-center w-full">
        <Image
          src="/illustrations/listing-home.png"
          alt="Child joining shopping planning"
          width={220}
          height={180}
          className="w-full max-w-[220px] h-auto object-contain"
          priority
        />
      </div>
    </ScreenShell>
  );
}