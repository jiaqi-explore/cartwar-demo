"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useTaskStore } from "@/stores/taskStore";
import { SkeletonScreen } from "@/components/skeletons/SkeletonScreen";

export default function ItemDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const currentTask = useTaskStore((s) => s.currentTask);
  const scanItem = useTaskStore((s) => s.scanItem);
  const checkCompletion = useTaskStore((s) => s.checkCompletion);
  const completeTaskAndGoCongrats = useTaskStore(
    (s) => s.completeTaskAndGoCongrats
  );

  const item = currentTask?.items.find((i) => i.id === id);

  const handleScan = () => {
    scanItem({ itemId: id, finalPrice: 2.99, quantity: 1 });
    if (checkCompletion()) {
      completeTaskAndGoCongrats();
      router.push("/shopping/congratulations");
    } else {
      router.push("/shopping/task");
    }
  };

  return (
    <SkeletonScreen title={item?.name ?? `Item ${id}`} backHref="/shopping/scan">
      <p className="text-body text-body-secondary mb-4">
        [Placeholder: item detail]
      </p>
      <button
        type="button"
        className="primary-button text-button-label w-full"
        onClick={handleScan}
      >
        Mark scanned
      </button>
      <Link href="/shopping/task" className="block mt-4 text-body underline">
        ← Back to task
      </Link>
    </SkeletonScreen>
  );
}
