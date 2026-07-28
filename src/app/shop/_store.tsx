"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  ShoppingBag,
  User,
  Heart,
  Sparkles,
  ChevronRight,
  Gem,
} from "lucide-react";
import { useCart } from "./cart-context";

export function StoreHeader() {
  const { count } = useCart();
  const pathname = usePathname();
  const navLinks = [
    { label: "Home", href: "/shop" },
    { label: "Shop all", href: "/shop/products" },
    { label: "My orders", href: "/shop/orders" },
  ];

  return (
    <header className="sticky top-0 z-40">
      {/* Announcement bar */}
      <div className="bg-primary text-primary-foreground text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          <span className="font-medium tracking-wide">
            Free shipping on orders over ৳5,000 · Heritage couture &amp; handwoven sarees
          </span>
        </div>
      </div>

      {/* Main bar */}
      <div className="bg-card/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-18 py-3 flex items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/shop" className="flex items-center gap-2.5 shrink-0 group">
              <span className="relative h-10 w-10 rounded-xl bg-primary grid place-items-center shadow-sm">
                <Gem className="h-5 w-5 text-primary" />
                <span className="absolute -inset-px rounded-xl ring-1 ring-ring" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-lg font-bold tracking-tight text-primary">
                  Libas
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-semibold">
                  Heritage Couture
                </span>
              </span>
            </Link>

            {/* Nav */}
            <nav className="hidden md:flex items-center gap-8 text-sm">
              {navLinks.map((l) => {
                const active = pathname === l.href;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={[
                      "relative font-medium transition-colors py-1",
                      active
                        ? "text-primary"
                        : "text-muted-foreground hover:text-primary",
                    ].join(" ")}
                  >
                    {l.label}
                    <span
                      className={[
                        "absolute -bottom-0.5 left-0 h-0.5 bg-primary transition-all duration-300",
                        active ? "w-full" : "w-0 group-hover:w-full",
                      ].join(" ")}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                className="h-10 w-10 rounded-full grid place-items-center text-muted-foreground hover:text-primary hover:bg-primary-soft/60 transition-colors"
                aria-label="Search"
              >
                <Search className="h-[18px] w-[18px]" />
              </button>
              <Link
                href="/shop/orders"
                className="h-10 w-10 rounded-full grid place-items-center text-muted-foreground hover:text-primary hover:bg-primary-soft/60 transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="h-[18px] w-[18px]" />
              </Link>
              <Link
                href="/shop/cart"
                className="relative h-10 w-10 rounded-full grid place-items-center text-muted-foreground hover:text-primary hover:bg-primary-soft/60 transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag className="h-[18px] w-[18px]" />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-5 min-w-5 px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold grid place-items-center ring-2 ring-primary-foreground">
                    {count}
                  </span>
                )}
              </Link>
              <Link
                href="/shop/account"
                className="h-10 w-10 rounded-full grid place-items-center text-muted-foreground hover:text-primary hover:bg-primary-soft/60 transition-colors"
                aria-label="Account"
              >
                <User className="h-[18px] w-[18px]" />
              </Link>
              <Link
                href="/admin"
                className="hidden sm:inline-flex h-9 px-4 rounded-full border border-primary/30 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors items-center gap-1.5"
              >
                Admin
                <ChevronRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export function StoreFooter() {
  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="h-10 w-10 rounded-xl bg-primary-foreground/10 grid place-items-center ring-1 ring-ring">
                <Gem className="h-5 w-5 text-primary" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-lg font-bold">Libas</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-semibold">
                  Heritage Couture
                </span>
              </span>
            </div>
            <p className="text-sm text-primary-foreground/70 max-w-xs leading-relaxed">
              Curated handwoven sarees &amp; couture from master artisans.
              Heritage craftsmanship, delivered with care.
            </p>
          </div>
          {[
            { title: "Shop", links: ["All sarees", "Silk", "Jamdani", "New arrivals"] },
            { title: "Support", links: ["Help center", "Shipping", "Returns", "Track order"] },
            { title: "House", links: ["Our story", "Artisans", "Contact", "Privacy"] },
          ].map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5 text-sm text-primary-foreground/70">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link href="/shop/products" className="hover:text-primary-foreground transition-colors">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-primary-foreground/15 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/60">
          <p>© 2026 Libas · Heritage Couture. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Handcrafted with love
            <Sparkles className="h-3 w-3 text-primary" />
          </p>
        </div>
      </div>
    </footer>
  );
}

export function ProductCard({ product }: { product: import("../../data/products").Product }) {
  const { add } = useCart();
  return (
    <div className="group rounded-2xl bg-card border border-border overflow-hidden flex flex-col hover:shadow-xl hover:shadow-primary/5 hover:border-primary/40 transition-all duration-300">
      <Link href={`/shop/products/${product.id}`} className="block relative">
        <div className="aspect-[4/5] bg-primary-soft/30 grid place-items-center relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              const t = e.currentTarget;
              t.style.display = "none";
              const fb = t.nextElementSibling as HTMLElement | null;
              if (fb) fb.style.display = "grid";
            }}
          />
          <span
            className="absolute inset-0 text-6xl grid place-items-center"
            style={{ display: "none" }}
          >
            🥻
          </span>
          {/* gradient overlay for badge legibility */}
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/20 to-transparent pointer-events-none" />
          {product.badge && (
            <span
              className={[
                "absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-wider h-6 px-2.5 rounded-full grid place-items-center z-10 backdrop-blur",
                product.badge === "Sale"
                  ? "bg-primary text-primary-foreground"
                  : product.badge === "Low stock"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card/90 text-primary",
              ].join(" ")}
            >
              {product.badge}
            </span>
          )}
        </div>
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <p className="text-[10px] uppercase tracking-[0.15em] text-primary font-semibold">
          {product.category}
        </p>
        <Link href={`/shop/products/${product.id}`}>
          <h3 className="text-sm font-semibold mt-1.5 line-clamp-2 text-foreground hover:text-primary transition-colors leading-snug">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
          <span className="text-primary">★</span>
          <span className="font-semibold text-foreground">{product.rating}</span>
          <span>({product.reviews})</span>
        </div>
        <div className="mt-auto pt-4 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-base font-bold text-primary">
              ৳{product.price.toLocaleString()}
            </span>
            {product.oldPrice && (
              <span className="text-xs text-muted-foreground line-through">
                ৳{product.oldPrice.toLocaleString()}
              </span>
            )}
          </div>
          <button
            onClick={() => add(product)}
            className="h-9 px-4 rounded-full bg-primary text-primary-foreground text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-95 transition-opacity shrink-0 shadow-sm"
            aria-label="Add to cart"
          >
            <ShoppingBag className="h-4 w-4" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
