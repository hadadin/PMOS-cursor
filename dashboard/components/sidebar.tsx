"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Calendar,
  BarChart3,
  Users,
  Layers,
  Plug,
  CalendarDays,
  CalendarRange,
  CalendarClock,
  Inbox,
} from "lucide-react";

const mainNav = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/tasks", label: "Tasks", icon: CheckSquare },
  { href: "/meetings", label: "Meetings", icon: Calendar },
  { href: "/kpis", label: "KPIs", icon: BarChart3 },
  { href: "/stakeholders", label: "Stakeholders", icon: Users },
  { href: "/domains", label: "Domains", icon: Layers },
  { href: "/integrations", label: "Integrations", icon: Plug },
];

const timeNav = [
  { href: "/day", label: "Day", icon: CalendarDays },
  { href: "/week", label: "Week", icon: CalendarRange },
  { href: "/month", label: "Month", icon: CalendarClock },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 border-r border-[var(--border)] bg-[var(--muted)] flex flex-col h-screen">
      <div className="p-4 border-b border-[var(--border)]">
        <h1 className="text-lg font-semibold">PM OS</h1>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {mainNav.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
              pathname === href
                ? "bg-[var(--accent)] text-white"
                : "text-[var(--foreground)] hover:bg-white"
            }`}
          >
            <Icon size={16} />
            {label}
          </Link>
        ))}

        <div className="pt-4 pb-1 px-3 text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wide">
          Time Views
        </div>
        {timeNav.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
              pathname.startsWith(href)
                ? "bg-[var(--accent)] text-white"
                : "text-[var(--foreground)] hover:bg-white"
            }`}
          >
            <Icon size={16} />
            {label}
          </Link>
        ))}
      </nav>

      <div className="p-3 border-t border-[var(--border)]">
        <Link
          href="/inbox"
          className="flex items-center gap-2 px-3 py-2 rounded-md text-sm hover:bg-white"
        >
          <Inbox size={16} />
          Inbox
        </Link>
      </div>
    </aside>
  );
}
