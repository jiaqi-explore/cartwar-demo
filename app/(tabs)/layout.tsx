"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ScreenLayout } from "@/components/layout/ScreenLayout";
import { BottomTabBar } from "@/components/navigation/BottomTabBar";
import type { TabKey } from "@/stores/taskStore";
import { useTaskStore } from "@/stores/taskStore";

const TOP_LEVEL_TAB_ROUTES = ["/listing", "/shopping", "/goal"] as const;

function isTopLevelTabRoute(pathname: string): boolean {
  return TOP_LEVEL_TAB_ROUTES.some(
    (route) => pathname === route || pathname === `${route}/`
  );
}

function syncActiveTabFromPath(pathname: string): TabKey {
  if (pathname.startsWith("/shopping")) return "shopping";
  if (pathname.startsWith("/goal")) return "goal";
  return "listing";
}

export default function TabsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const setActiveTab = useTaskStore((s) => s.setActiveTab);

  useEffect(() => {
    setActiveTab(syncActiveTabFromPath(pathname));
  }, [pathname, setActiveTab]);

  const showTabBar = isTopLevelTabRoute(pathname);

  return (
    <ScreenLayout bottomNav={showTabBar ? <BottomTabBar /> : undefined}>
      {children}
    </ScreenLayout>
  );
}
