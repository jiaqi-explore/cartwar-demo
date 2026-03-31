import Link from "next/link";

type SkeletonScreenProps = {
  title: string;
  backHref?: string;
  nextHref?: string;
  nextLabel?: string;
  children?: React.ReactNode;
};

export function SkeletonScreen({
  title,
  backHref,
  nextHref,
  nextLabel = "Next",
  children,
}: SkeletonScreenProps) {
  return (
    <div className="flex flex-col gap-6 flex-1">
      <div className="flex items-center gap-4">
        {backHref && (
          <Link
            href={backHref}
            className="text-body text-[var(--color-stone-grey)] underline"
          >
            ← Back
          </Link>
        )}
      </div>
      <h1 className="text-screen-title">{title}</h1>
      {children && (
        <div className="flex-1 flex flex-col min-h-0">{children}</div>
      )}
      {nextHref && (
        <Link href={nextHref} className="block mt-auto">
          <span className="primary-button text-button-label inline-flex justify-center w-full">
            {nextLabel}
          </span>
        </Link>
      )}
    </div>
  );
}
