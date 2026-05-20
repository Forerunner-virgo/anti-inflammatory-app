"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/", label: "首页", icon: "🏠" },
  { href: "/recipes", label: "膳单", icon: "📜" },
  { href: "/ingredients", label: "百科", icon: "🌿" },
  { href: "/profile", label: "我的", icon: "☯" },
] as const;

export function TabBar() {
  const pathname = usePathname();
  const hide =
    (pathname.startsWith("/recipes/") && pathname !== "/recipes") ||
    (pathname.startsWith("/ingredients/") && pathname !== "/ingredients");

  if (hide) return null;

  return (
    <nav className="shrink-0 border-t border-border/90 bg-rice/95 px-3 pb-2 pt-2 backdrop-blur-md">
      <div className="flex justify-around">
        {TABS.map((tab) => {
          const active =
            tab.href === "/"
              ? pathname === "/"
              : pathname.startsWith(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center gap-0.5 rounded-xl px-4 py-1.5 transition-colors ${
                active ? "text-sage" : "text-ink-muted"
              }`}
            >
              <span className="text-lg leading-none">{tab.icon}</span>
              <span
                className={`text-[10px] ${active ? "font-medium text-ink-soft" : ""}`}
              >
                {tab.label}
              </span>
              {active && (
                <span className="h-0.5 w-4 rounded-full bg-sage" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
