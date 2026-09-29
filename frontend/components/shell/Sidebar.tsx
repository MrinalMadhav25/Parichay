"use client";

import clsx from "clsx";
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Database,
  FileBarChart,
  GitCompareArrows,
  LayoutDashboard,
  ListChecks,
  Package,
  Settings,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const PRIMARY = [
  { href: "/", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/materials", label: "Materials", icon: Package },
  { href: "/harmonization", label: "Harmonization", icon: GitCompareArrows },
  { href: "/review", label: "Review Queue", icon: ListChecks },
  { href: "/governance", label: "Governance Gate", icon: ShieldCheck },
  { href: "/cpses", label: "CPSEs", icon: Building2 },
  { href: "/data-sources", label: "Data Sources", icon: Database },
  { href: "/reports", label: "Reports", icon: FileBarChart },
];

const SECONDARY = [
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/help", label: "Help", icon: CircleHelp },
];

function NavLink({
  href,
  label,
  icon: Icon,
  active,
  collapsed,
}: {
  href: string;
  label: string;
  icon: typeof Package;
  active: boolean;
  collapsed: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      title={collapsed ? label : undefined}
      className={clsx(
        "flex items-center rounded text-sm transition-colors",
        collapsed
          ? "h-9 w-9 mx-auto justify-center"
          : "h-8 px-2.5 gap-2.5",
        active
          ? "bg-accent-500 text-white font-medium shadow-sm"
          : "text-ink-muted hover:bg-surface-muted hover:text-ink"
      )}
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden />
      {!collapsed && <span className="truncate">{label}</span>}
    </Link>
  );
}

export function Sidebar({
  collapsed,
  onToggle,
}: {
  collapsed: boolean;
  onToggle: () => void;
}) {
  const pathname = usePathname() || "/";

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <aside
      className={clsx(
        "hidden lg:flex shrink-0 flex-col border-r border-line bg-surface transition-all duration-200 select-none relative",
        collapsed ? "w-16" : "w-60"
      )}
    >
      {/* Brand Header */}
      <div
        className={clsx(
          "h-14 flex items-center border-b border-line px-3",
          collapsed ? "justify-center" : "justify-between"
        )}
      >
        <Link href="/" className="flex items-center gap-2.5 min-w-0 group" title="Parichay">
          {collapsed ? (
            <div className="relative h-8 w-8 rounded overflow-hidden flex items-center justify-center bg-white border border-line">
              <Image
                src="/parichay-logo.jpg"
                alt="Parichay Logo"
                width={32}
                height={32}
                className="object-contain"
                priority
              />
            </div>
          ) : (
            <div className="flex items-center gap-2 min-w-0">
              <div className="relative h-8 w-28 shrink-0 flex items-center">
                <Image
                  src="/parichay-logo.jpg"
                  alt="Parichay Logo"
                  fill
                  sizes="112px"
                  className="object-contain object-left"
                  priority
                />
              </div>
            </div>
          )}
        </Link>

        {/* Toggle Collapse Button */}
        {!collapsed && (
          <button
            type="button"
            onClick={onToggle}
            className="h-7 w-7 rounded border border-line flex items-center justify-center text-ink-muted hover:text-ink hover:bg-surface-muted transition-colors"
            title="Collapse sidebar"
            aria-label="Collapse sidebar"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* When collapsed, toggle button at top */}
      {collapsed && (
        <div className="py-2 flex justify-center border-b border-line">
          <button
            type="button"
            onClick={onToggle}
            className="h-7 w-7 rounded border border-line flex items-center justify-center text-ink-muted hover:text-ink hover:bg-surface-muted transition-colors"
            title="Expand sidebar"
            aria-label="Expand sidebar"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto p-2 space-y-1">
        {PRIMARY.map((item) => (
          <NavLink
            key={item.href}
            {...item}
            active={isActive(item.href, item.exact)}
            collapsed={collapsed}
          />
        ))}
      </nav>

      {/* Secondary & User Profile */}
      <div className="p-2 border-t border-line space-y-1">
        {SECONDARY.map((item) => (
          <NavLink
            key={item.href}
            {...item}
            active={isActive(item.href)}
            collapsed={collapsed}
          />
        ))}

        <div
          className={clsx(
            "flex items-center mt-1 rounded bg-surface-subtle border border-line/60 transition-all",
            collapsed ? "h-10 w-10 mx-auto justify-center p-0" : "h-11 px-2.5 gap-2.5"
          )}
          title="Material Data Manager (material.manager)"
        >
          <div className="h-7 w-7 rounded-full bg-accent-50 text-accent-700 border border-accent-200 flex items-center justify-center shrink-0">
            <UserRound className="h-3.5 w-3.5" aria-hidden />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-xs font-semibold text-ink leading-tight truncate">
                Material Data Manager
              </p>
              <p className="text-2xs text-ink-subtle leading-tight truncate font-mono">
                material.manager
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
