"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  Home,
  ShoppingCart,
  Package,
  Receipt,
  Users,
  Truck,
  CreditCard,
  ShieldCheck,
  UserCog,
  BarChart3,
  LifeBuoy,
  Settings,
  Box,
  ClipboardList,
} from "lucide-react";
import { useMobileNav } from "./MobileNav";

type NavItem = {
  label: string;
  icon: typeof Home;
  href: string;
  children?: { label: string; href: string }[];
};

const navGroups: { items: NavItem[] }[] = [
  { items: [{ label: "Dashboard", icon: Home, href: "/admin/dashboard" }] },
  {
    items: [
      {
        label: "Sell",
        icon: ShoppingCart,
        href: "/admin/sell",
        children: [
          { label: "Quick sale", href: "/admin/sell/quick-sale" },
          { label: "Invoice sale", href: "/admin/sell/invoice-sale" },
        ],
      },
      { label: "Products", icon: Package, href: "/admin/products" },
      { label: "Stock", icon: Box, href: "/admin/stock" },
      { label: "Sales", icon: Receipt, href: "/admin/sales" },
      { label: "Customers", icon: Users, href: "/admin/customers" },
      { label: "Purchases", icon: ClipboardList, href: "/admin/purchases" },
      { label: "Suppliers", icon: Truck, href: "/admin/suppliers" },
      { label: "Payments", icon: CreditCard, href: "/admin/payments" },
      { label: "Warranty", icon: ShieldCheck, href: "/admin/warranty" },
      { label: "Staff", icon: UserCog, href: "/admin/staff" },
      { label: "Reports", icon: BarChart3, href: "/admin/reports" },
      { label: "Support", icon: LifeBuoy, href: "/admin/support" },
      { label: "Settings", icon: Settings, href: "/admin/settings" },
    ],
  },
];

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex-1 px-3 py-4 space-y-1 text-sm overflow-y-auto">
      {navGroups.map((group, gi) => (
        <div key={gi} className="space-y-0.5">
          {group.items.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
            <div key={item.label}>
              <Link
                href={item.href}
                onClick={onNavigate}
                className={[
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/60",
                ].join(" ")}
              >
                <item.icon className="h-[18px] w-[18px]" />
                <span className="flex-1 text-left">{item.label}</span>
              </Link>
              {item.children && (
                <div className="ml-10 mt-1 mb-1 space-y-0.5">
                  {item.children.map((c) => {
                    const childActive = pathname === c.href;
                    return (
                    <Link
                      key={c.label}
                      href={c.href}
                      onClick={onNavigate}
                      className={[
                        "block w-full text-left px-3 py-1.5 rounded-md text-[13px] transition-colors",
                        childActive
                          ? "text-foreground font-medium"
                          : "text-muted-foreground hover:text-foreground",
                      ].join(" ")}
                    >
                      {c.label}
                    </Link>
                    );
                  })}
                </div>
              )}
            </div>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

export function Sidebar() {
  const { open, setOpen } = useMobileNav();
  const pathname = usePathname();

  // Close drawer on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname, setOpen]);

  return (
    <>
      {/* Desktop sidebar (md+) */}
      <aside className="hidden md:flex w-60 shrink-0 bg-sidebar border-r border-sidebar-border flex-col">
        <NavList />
      </aside>

      {/* Mobile drawer */}
      {/* Backdrop */}
      <div
        className={[
          "fixed inset-0 z-50 bg-black/40 backdrop-blur-sm md:hidden transition-opacity",
          open ? "opacity-100" : "opacity-0 pointer-events-none",
        ].join(" ")}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      {/* Drawer panel */}
      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] bg-sidebar border-r border-sidebar-border flex flex-col md:hidden transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
        role="dialog"
        aria-label="Navigation"
      >
        <div className="h-14 px-4 flex items-center justify-between border-b border-sidebar-border shrink-0">
          <span className="flex items-center gap-2 text-sm font-semibold">
            <span className="h-6 w-6 rounded-md bg-primary-soft text-accent-foreground grid place-items-center text-[11px] font-semibold">
              S
            </span>
            ShopStock
          </span>
          <button
            onClick={() => setOpen(false)}
            className="h-8 w-8 rounded-md grid place-items-center text-muted-foreground hover:bg-sidebar-accent"
            aria-label="Close menu"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <NavList onNavigate={() => setOpen(false)} />
      </aside>
    </>
  );
}
