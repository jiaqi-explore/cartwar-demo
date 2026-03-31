import { SkeletonScreen } from "@/components/skeletons/SkeletonScreen";

export default function OurBudgetLimitsPage() {
  return (
    <SkeletonScreen
      title="Our budget limits"
      backHref="/shopping"
      nextHref="/shopping/task"
    >
      <p className="text-body text-body-secondary">
        [Placeholder: budget limits]
      </p>
    </SkeletonScreen>
  );
}
