"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Flame, ArrowRight, ShoppingBag, Zap } from "lucide-react";
import { useCart } from "./cart-context";
import { products, type Product } from "../../data/products";

// Pick the products that are on sale (have oldPrice) for the flash sale
const saleProducts = products.filter((p) => p.oldPrice).slice(0, 4);

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function FlashCard({ product }: { product: Product }) {
  const { add } = useCart();
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <div className="group relative rounded-2xl bg-card border-2 border-primary/40 overflow-hidden flex flex-col hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
      {/* Discount ribbon */}
      <div className="absolute top-0 right-0 z-20">
        <div className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-bl-xl flex items-center gap-1">
          <Flame className="h-3 w-3 text-primary" />
          -{discount}%
        </div>
      </div>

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

        {/* Stock progress bar */}
        <div className="mt-3">
          <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
            <span>Selling fast</span>
            <span className="font-semibold text-primary">{product.stock} left</span>
          </div>
          <div className="h-1.5 rounded-full bg-primary-soft overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-warning rounded-full"
              style={{ width: `${Math.min(100, (product.stock / 30) * 100)}%` }}
            />
          </div>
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

export function FlashSale() {
  // Countdown — ends in 1 day, 8 hours, 42 minutes, 15 seconds from load
  const [time, setTime] = useState({ d: 1, h: 8, m: 42, s: 15 });

  useEffect(() => {
    const t = setInterval(() => {
      setTime((prev) => {
        let { d, h, m, s } = prev;
        s -= 1;
        if (s < 0) {
          s = 59;
          m -= 1;
        }
        if (m < 0) {
          m = 59;
          h -= 1;
        }
        if (h < 0) {
          h = 23;
          d -= 1;
        }
        if (d < 0) {
          d = 1;
          h = 8;
          m = 42;
          s = 15;
        }
        return { d, h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const units = [
    { label: "Days", value: time.d },
    { label: "Hours", value: time.h },
    { label: "Mins", value: time.m },
    { label: "Secs", value: time.s },
  ];

  return (
    <section className="py-8">
      <div className="rounded-3xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground overflow-hidden relative">
        {/* decorative circles */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10" />
        <div className="absolute -left-16 -bottom-16 h-48 w-48 rounded-full bg-primary/10" />

        <div className="relative p-6 lg:p-8">
          {/* Header row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-7">
            <div className="flex items-center gap-4">
              <span className="h-14 w-14 rounded-2xl bg-primary text-primary-foreground grid place-items-center shrink-0 shadow-lg">
                <Flame className="h-7 w-7" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-primary font-semibold flex items-center gap-1.5">
                  <Zap className="h-3 w-3" />
                  Flash Sale
                </p>
                <h2 className="text-2xl lg:text-3xl font-bold tracking-tight mt-0.5">
                  Up to 25% off — today only
                </h2>
              </div>
            </div>

            {/* Countdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-[0.15em] text-primary-foreground/60 mr-1 hidden sm:inline">
                Ends in
              </span>
              {units.map((u, i) => (
                <div key={u.label} className="flex items-center gap-2">
                  <div className="flex flex-col items-center">
                    <div className="h-12 w-12 lg:h-14 lg:w-14 rounded-xl bg-primary-foreground/10 backdrop-blur ring-1 ring-ring grid place-items-center">
                      <span className="text-lg lg:text-xl font-bold tabular-nums text-primary-foreground">
                        {pad(u.value)}
                      </span>
                    </div>
                    <span className="text-[9px] uppercase tracking-wider text-primary-foreground/50 mt-1">
                      {u.label}
                    </span>
                  </div>
                  {i < units.length - 1 && (
                    <span className="text-primary font-bold text-lg -mt-4">:</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {saleProducts.map((p) => (
              <FlashCard key={p.id} product={p} />
            ))}
          </div>

          {/* CTA */}
          <div className="mt-7 text-center">
            <Link
              href="/shop/products"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-card transition-colors shadow-lg"
            >
              Shop all deals
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
