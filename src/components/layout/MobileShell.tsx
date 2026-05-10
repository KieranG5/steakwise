"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconCalendarWeek,
  IconChartBar,
  IconFlame,
  IconHome,
  IconListCheck,
  IconMessageHeart,
  IconSparkles,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { AccountStatus } from "@/components/auth/AccountStatus";

const tabs = [
  { href: "/dashboard", label: "Overview", icon: IconHome, exact: true },
  { href: "/dashboard/log", label: "Log", icon: IconListCheck },
  { href: "/dashboard/week", label: "Week", icon: IconCalendarWeek },
  { href: "/dashboard/plan", label: "AI Plan", icon: IconSparkles },
  { href: "/dashboard/progress", label: "Progress", icon: IconChartBar },
  { href: "/dashboard/coach", label: "Coach", icon: IconMessageHeart },
];

export function MobileShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-bg-secondary px-0 text-text-primary sm:px-5 sm:py-5">
      <div className="mx-auto flex min-h-screen w-full max-w-[420px] flex-col overflow-hidden bg-bg-primary shadow-sm sm:min-h-[820px] sm:rounded-[28px] sm:border sm:border-border-secondary">
        <div className="flex items-center justify-between px-5 pb-1 pt-3 text-[11px] font-semibold text-text-tertiary">
          <span>9:41</span>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1">
              <IconFlame className="h-3.5 w-3.5 text-streakwise-gold-400" />
              Tasks Tracker
            </span>
            <AccountStatus />
          </div>
        </div>
        <main className="flex-1 overflow-y-auto px-4 pb-24 pt-3">{children}</main>
        <nav className="fixed bottom-0 left-1/2 z-50 w-full max-w-[420px] -translate-x-1/2 border-t border-border-tertiary bg-bg-primary/95 px-2 pb-3 pt-2 backdrop-blur sm:bottom-5 sm:rounded-b-[28px]">
          <ul className="flex items-center justify-around">
            {tabs.map(({ href, label, icon: Icon, exact }) => {
              const active = exact ? pathname === href : pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={cn(
                      "flex min-w-12 flex-col items-center gap-0.5 rounded-lg px-1.5 py-1 text-[9px] font-semibold transition",
                      active ? "text-streakwise-purple-500" : "text-text-tertiary hover:text-text-secondary",
                    )}
                  >
                    <Icon className="h-[19px] w-[19px]" stroke={active ? 2.4 : 1.8} />
                    <span>{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
