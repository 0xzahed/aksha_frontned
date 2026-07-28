"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingBag, Package, ShoppingCart, User } from "lucide-react";
import { useCart } from "./cart-context";

const items = [
  { label: "Home", href: "/shop", icon: Home, match: "/shop" },
  { label: "Shop", href: "/shop/products", icon: Package, match: "/shop/products" },
  { label: "Orders", href: "/shop/orders", icon: ShoppingBag, match: "/shop/orders" },
  { label: "Cart", href: "/shop/cart", icon: ShoppingCart, match: "/shop/cart", showBadge: true },
  { label: "Account", href: "/shop/account", icon: User, match: "/shop/account" },
];

export function ShopBottomNav() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-card/95 backdrop-blur border-t border-border"
      aria-label="Bottom navigation"
    >
      <div className="grid grid-cols-5 h-16">
        {items.map((item) => {
          const active =
            item.match === "/shop"
              ? pathname === "/shop"
              : pathname === item.match || pathname.startsWith(item.match + "/");
          return (
            <Link
              key={item.label}
              href={item.href}
              className={[
                "relative flex flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors",
                active ? "text-primary" : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              <span className="relative">
                <item.icon className="h-5 w-5" />
                {item.showBadge && count > 0 && (
                  <span className="absolute -top-1.5 -right-2 h-4 min-w-4 px-1 rounded-full bg-primary text-primary-foreground text-[9px] font-bold grid place-items-center ring-2 ring-card">
                    {count}
                  </span>
                )}
              </span>
              <span>{item.label}</span>
              {active && (
                <span className="absolute top-0 inset-x-3 h-0.5 rounded-full bg-primary" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
