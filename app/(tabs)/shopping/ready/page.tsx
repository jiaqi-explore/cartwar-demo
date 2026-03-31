"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";

export default function ReadyToShopPage() {
  return (
    <div className="flex flex-col gap-6 flex-1">
      <Card className="flex flex-col gap-6 flex-1">
        <h1 className="text-screen-title">Ready to shop?</h1>
        <p className="text-body text-body-secondary">
          Great! The next step is to go to the store and scan items to complete
          your task.
        </p>
        <div className="flex flex-col gap-3 mt-auto">
          <Link
            href="/shopping/task"
            className="primary-button text-button-label w-full inline-flex justify-center"
          >
            Start shopping
          </Link>
          <Link
            href="/listing/view-shopping-list"
            className="py-3 rounded-[16px] border border-[var(--color-cloud-grey)] text-body text-center"
          >
            Edit my list
          </Link>
        </div>
      </Card>
    </div>
  );
}
