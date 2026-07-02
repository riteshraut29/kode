"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Mobile-first bottom navigation. Static routes, no logic.

const tabs = [
  { href: "/dashboard", label: "Home", icon: "🏠" },
  { href: "/opportunities", label: "Jobs", icon: "🔍" },
  { href: "/resume", label: "Resume", icon: "📄" },
  { href: "/course", label: "Course", icon: "🎓" },
  { href: "/interview", label: "Interview", icon: "🎤" },
  { href: "/progress", label: "Progress", icon: "📈" },
];

export default function BottomNav() {
  const pathname = usePathname();

  // Hide the nav on the Quick Start (landing) screen.
  if (pathname === "/") return null;

  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 mx-auto flex max-w-md justify-between border-t border-slate-200 bg-white/95 px-2 py-2 backdrop-blur">
      {tabs.map((tab) => {
        const active = pathname.startsWith(tab.href);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`flex flex-1 flex-col items-center rounded-lg py-1 text-[10px] font-medium ${
              active ? "text-brand" : "text-slate-400"
            }`}
          >
            <span className="text-lg">{tab.icon}</span>
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
