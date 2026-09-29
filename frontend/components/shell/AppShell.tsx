"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { Crumb, Header } from "./Header";
import { Sidebar } from "./Sidebar";

export function AppShell({
  crumbs,
  children,
}: {
  crumbs: Crumb[];
  children: ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);

  // Persist sidebar collapsed preference across pages
  useEffect(() => {
    const saved = localStorage.getItem("parichay_sidebar_collapsed");
    if (saved !== null) {
      setCollapsed(saved === "true");
    }
  }, []);

  const handleToggle = () => {
    setCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem("parichay_sidebar_collapsed", String(next));
      return next;
    });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-surface-subtle">
      <Sidebar collapsed={collapsed} onToggle={handleToggle} />
      <div className="flex flex-col flex-1 min-w-0">
        <Header crumbs={crumbs} onToggleSidebar={handleToggle} isSidebarCollapsed={collapsed} />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
