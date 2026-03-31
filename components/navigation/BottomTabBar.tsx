"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { TabKey } from "@/stores/taskStore";
import { useTaskStore } from "@/stores/taskStore";

const TABS: { key: TabKey; label: string; href: string }[] = [
  { key: "listing", label: "Listing", href: "/listing" },
  { key: "shopping", label: "Shopping", href: "/shopping" },
  { key: "goal", label: "Goal", href: "/goal" },
];

function ListingIcon({ className }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect x="2" y="1" width="20" height="21" rx="1.74669" fill="currentColor" />
      <rect x="4.28271" y="9.73364" width="15.9783" height="1.74669" rx="0.873346" fill="white" />
      <rect x="4.28271" y="13.2271" width="13.6957" height="1.74669" rx="0.873346" fill="white" />
      <rect x="4.28271" y="16.7205" width="15.9783" height="1.74669" rx="0.873346" fill="white" />
      <path d="M7.41504 2.96509C7.81647 3.76795 8.63706 4.27511 9.53469 4.27511H13.5922C14.4898 4.27511 15.3104 3.76795 15.7118 2.96509" stroke="white" strokeWidth="1.74669" strokeLinecap="round" />
    </svg>
  );
}

function ShoppingIcon({ className }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M8.26509 7.11119L8.243 6.93862C8.20591 6.64736 8.07624 6.38088 7.87784 6.18814C7.67943 5.99541 7.4256 5.88936 7.163 5.8895H5.45402C5.38238 5.8895 5.31144 5.90531 5.24525 5.93602C5.17907 5.96674 5.11893 6.01176 5.06827 6.06851C5.01762 6.12527 4.97743 6.19264 4.95002 6.2668C4.9226 6.34095 4.90849 6.42043 4.90849 6.50069C4.90849 6.58095 4.9226 6.66043 4.95002 6.73458C4.97743 6.80873 5.01762 6.87611 5.06827 6.93286C5.11893 6.98962 5.17907 7.03464 5.24525 7.06535C5.31144 7.09607 5.38238 7.11188 5.45402 7.11188H7.163L8.12027 14.618C8.15737 14.9093 8.28703 15.1757 8.48544 15.3685C8.68385 15.5612 8.93767 15.6673 9.20028 15.6671H16.3639C16.5086 15.6671 16.6473 15.6027 16.7496 15.4881C16.8519 15.3735 16.9094 15.218 16.9094 15.0559C16.9094 14.8938 16.8519 14.7384 16.7496 14.6238C16.6473 14.5091 16.5086 14.4447 16.3639 14.4447H9.20028L9.04441 13.2224H15.8822C16.4326 13.2224 16.8965 12.7631 16.9646 12.1519L17.3739 8.4855C17.3807 8.40987 17.3807 8.40988 17.3825 8.33425C17.3825 7.65913 16.8941 7.11188 16.2915 7.11188H8.26571L8.26509 7.11119ZM8.88855 12L8.42095 8.33356H16.2909L15.8816 12H8.88793H8.88855ZM9.81821 1H14.1818C19.6045 1 24 5.92456 24 12C24 18.0754 19.6045 23 14.1818 23H9.81821C4.39549 23 0 18.0754 0 12C0 5.92456 4.39549 1 9.81821 1ZM15.8184 18.7224C16.0354 18.7224 16.2435 18.6258 16.397 18.4539C16.5504 18.2819 16.6367 18.0487 16.6367 17.8056C16.6367 17.5624 16.5504 17.3293 16.397 17.1573C16.2435 16.9854 16.0354 16.8888 15.8184 16.8888C15.6013 16.8888 15.3932 16.9854 15.2397 17.1573C15.0863 17.3293 15.0001 17.5624 15.0001 17.8056C15.0001 18.0487 15.0863 18.2819 15.2397 18.4539C15.3932 18.6258 15.6013 18.7224 15.8184 18.7224ZM9.27269 18.7224C9.48971 18.7224 9.69784 18.6258 9.8513 18.4539C10.0048 18.2819 10.091 18.0487 10.091 17.8056C10.091 17.5624 10.0048 17.3293 9.8513 17.1573C9.69784 16.9854 9.48971 16.8888 9.27269 16.8888C9.05566 16.8888 8.84753 16.9854 8.69407 17.1573C8.54061 17.3293 8.4544 17.5624 8.4544 17.8056C8.4544 18.0487 8.54061 18.2819 8.69407 18.4539C8.84753 18.6258 9.05566 18.7224 9.27269 18.7224Z" fill="currentColor" />
    </svg>
  );
}

function GoalIcon({ className }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <g clipPath="url(#clip0_goal)">
        <path d="M12.9589 20.5234C12.3368 20.3195 11.665 20.3247 11.0461 20.5383L8.04092 21.5751C6.05054 22.2618 3.99045 20.7382 4.0643 18.6339L4.16187 15.8536C4.18651 15.1517 3.96408 14.4634 3.53335 13.9086L1.71503 11.5667C0.414085 9.89106 1.21571 7.43139 3.25413 6.84411L6.22699 5.98762C6.87863 5.79988 7.44745 5.39689 7.84067 4.84437L9.5305 2.46995C10.7337 0.779249 13.2489 0.791458 14.4357 2.49376L16.1431 4.94281C16.5459 5.5206 17.1391 5.93824 17.8189 6.12257L20.6055 6.87815C22.6851 7.44204 23.5098 9.94915 22.1711 11.6375L20.4862 13.7625C20.0433 14.3211 19.8137 15.0191 19.8387 15.7316L19.9382 18.566C20.0114 20.6505 17.9877 22.1716 16.0057 21.522L12.9589 20.5234Z" fill="currentColor" />
      </g>
      <defs>
        <clipPath id="clip0_goal">
          <rect width="24" height="24" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

const TAB_ICONS: Record<TabKey, React.ComponentType<{ className?: string }>> = {
  listing: ListingIcon,
  shopping: ShoppingIcon,
  goal: GoalIcon,
};

export function BottomTabBar() {
  const pathname = usePathname();
  const setActiveTab = useTaskStore((s) => s.setActiveTab);

  return (
    <div className="flex items-center justify-between gap-4">
      {TABS.map((tab) => {
        const isActive =
          pathname === tab.href || pathname.startsWith(tab.href + "/");
        const Icon = TAB_ICONS[tab.key];

        return (
          <Link
            key={tab.key}
            href={tab.href}
            onClick={() => setActiveTab(tab.key)}
            className="flex min-h-[64px] flex-1 flex-col items-center justify-center gap-1 py-1"
            style={{
              color: isActive
                ? "var(--color-charcoal)"
                : "var(--color-disabled-grey)",
            }}
          >
            <span className="flex flex-col items-center gap-1">
              {isActive && (
                <span
                  className="h-[3px] w-6 shrink-0 rounded-full bg-[var(--color-charcoal)]"
                  aria-hidden
                />
              )}
              <Icon className="h-6 w-6 shrink-0" />
            </span>
            <span className="text-body-sm">{tab.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
