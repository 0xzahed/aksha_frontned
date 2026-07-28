"use client";

import Link from "next/link";
import { useMobileNav } from "./MobileNav";

export function TopBar() {
  const { toggle } = useMobileNav();
  return (
    <div className="h-14 border-b border-border flex items-center justify-between px-4 sm:px-6 gap-3">
      <div className="flex items-center gap-2 min-w-0">
        <button
          onClick={toggle}
          className="md:hidden h-9 w-9 rounded-md grid place-items-center text-muted-foreground hover:bg-muted shrink-0"
          aria-label="Open menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
        </button>
        <button className="flex items-center gap-2 text-sm font-medium min-w-0">
          <span className="h-6 w-6 rounded-md bg-primary-soft text-accent-foreground grid place-items-center text-[11px] font-semibold shrink-0">
            S
          </span>
          <span className="truncate">Atyaf Tayba Supplies</span>
          <svg className="hidden sm:block shrink-0" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
        </button>
      </div>
      <div className="flex items-center gap-2 sm:gap-3 text-muted-foreground shrink-0">
        <button className="h-8 w-8 rounded-full grid place-items-center hover:bg-muted" aria-label="Theme">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
        </button>
        <Link
          href="/admin/profile"
          className="flex items-center gap-1.5 h-8 px-2.5 rounded-md bg-primary-soft text-accent-foreground text-xs font-semibold hover:opacity-90 transition-opacity"
        >
          AZ
          <svg className="hidden sm:block" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
        </Link>
      </div>
    </div>
  );
}
