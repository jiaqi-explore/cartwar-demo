import type { PropsWithChildren, ReactNode } from "react";

type ScreenLayoutProps = PropsWithChildren<{
  bottomNav?: ReactNode;
}>;

export function ScreenLayout({ children, bottomNav }: ScreenLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <div
        className="flex-1 safe-area flex flex-col gap-4 min-h-0"
        style={{
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          // Keep the content above the fixed bottom tab bar.
          // Only apply the extra padding when bottom nav is actually rendered.
          // GoalFloatingProgress uses: bottom = 92px + safe-area-inset-bottom
          paddingBottom: bottomNav
            ? "calc(92px + env(safe-area-inset-bottom, 0px))"
            : undefined,
        }}
      >
        {children}
      </div>
      {bottomNav ? (
        <nav
          className="fixed bottom-0 left-0 right-0 z-30 border-t bg-white"
          style={{
            borderColor: "var(--color-cloud-grey)",
          }}
        >
          <div
            className="px-6 pt-2"
            style={{
              // Match BottomTabBar min-h + padding so bubble offset (92px) stays comfortable.
              paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 20px)",
            }}
          >
            {bottomNav}
          </div>
        </nav>
      ) : null}
    </div>
  );
}