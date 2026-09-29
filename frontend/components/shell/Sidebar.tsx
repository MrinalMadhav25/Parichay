"use client";

import clsx from "clsx";
import {
  Building2,
  ChevronLeft,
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
import { useState } from "react";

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
  showLabel,
}: {
  href: string;
  label: string;
  icon: typeof Package;
  active: boolean;
  showLabel: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      title={!showLabel ? label : undefined}
      className={clsx(
        "flex items-center rounded-lg text-sm transition-colors whitespace-nowrap",
        showLabel
          ? "h-10 px-3 gap-3"
          : "h-10 w-10 mx-auto justify-center",
        active
          ? "bg-accent-500 text-white font-medium shadow-sm"
          : "text-ink-muted hover:bg-surface-muted hover:text-ink"
      )}
    >
      <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden />
      {showLabel && <span className="truncate">{label}</span>}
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
  const [hovered, setHovered] = useState(false);

  // When collapsed, hovering temporarily expands the sidebar
  const isVisuallyExpanded = !collapsed || hovered;

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <aside
      onMouseEnter={() => { if (collapsed) setHovered(true); }}
      onMouseLeave={() => { setHovered(false); }}
      className={clsx(
        "hidden lg:flex shrink-0 flex-col border-r border-line bg-surface select-none transition-all duration-200 ease-in-out",
        collapsed && !hovered ? "w-[68px]" : "w-64",
        // When hover-expanding from collapsed, overlay on top of content
        collapsed && hovered && "absolute inset-y-0 left-0 z-40 shadow-xl"
      )}
    >
      {/* ─── Brand Header: Large Logo ─── */}
      <div
        className={clsx(
          "flex items-center border-b border-line shrink-0",
          isVisuallyExpanded ? "h-16 px-4 justify-between" : "h-16 justify-center px-2"
        )}
      >
        <Link href="/" className="flex items-center min-w-0 group" title="Parichay">
          {isVisuallyExpanded ? (
            <div className="relative h-10 w-36 shrink-0">
              <Image
                src="/parichay-logo.jpg"
                alt="Parichay"
                fill
                sizes="144px"
                className="object-contain object-left"
                priority
              />
            </div>
          ) : (
            <div className="relative h-9 w-9 rounded overflow-hidden bg-white border border-line flex items-center justify-center">
              <Image
                src="/parichay-logo.jpg"
                alt="Parichay"
                width={36}
                height={36}
                className="object-contain"
                priority
              />
            </div>
          )}
        </Link>

        {/* Collapse toggle (only when truly expanded, not hover-expanded) */}
        {isVisuallyExpanded && !collapsed && (
          <button
            type="button"
            onClick={onToggle}
            className="h-7 w-7 rounded-md border border-line flex items-center justify-center text-ink-muted hover:text-ink hover:bg-surface-muted transition-colors"
            title="Collapse sidebar"
            aria-label="Collapse sidebar"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* ─── Primary Navigation ─── */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5">
        {PRIMARY.map((item) => (
          <NavLink
            key={item.href}
            {...item}
            active={isActive(item.href, item.exact)}
            showLabel={isVisuallyExpanded}
          />
        ))}
      </nav>

      {/* ─── Secondary Nav & User Profile ─── */}
      <div className="px-3 py-3 border-t border-line space-y-1.5">
        {SECONDARY.map((item) => (
          <NavLink
            key={item.href}
            {...item}
            active={isActive(item.href)}
            showLabel={isVisuallyExpanded}
          />
        ))}

        {/* User Profile Card */}
        <div
          className={clsx(
            "flex items-center mt-2 rounded-lg bg-surface-subtle border border-line/60 transition-all",
            isVisuallyExpanded ? "h-12 px-3 gap-3" : "h-10 w-10 mx-auto justify-center p-0"
          )}
          title="Material Data Manager (material.manager)"
        >
          <div className="h-8 w-8 rounded-full bg-accent-50 text-accent-700 border border-accent-200 flex items-center justify-center shrink-0">
            <UserRound className="h-4 w-4" aria-hidden />
          </div>
          {isVisuallyExpanded && (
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
