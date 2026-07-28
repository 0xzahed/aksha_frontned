"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingBag, Minus, Plus, Check, Zap } from "lucide-react";
import { useCart } from "../../cart-context";
import type { Product } from "../../../../data/products";

export function ProductImage({ product }: { product: Product }) {
  return (
    <div className="rounded-3xl border border-border bg-primary-soft/20 aspect-[4/5] grid place-items-center relative overflow-hidden shadow-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-cover"
        onError={(e) => {
          const t = e.currentTarget;
          t.style.display = "none";
          const fb = t.nextElementSibling as HTMLElement | null;
          if (fb) fb.style.display = "grid";
        }}
      />
      <span
        className="absolute inset-0 text-[10rem] grid place-items-center"
        style={{ display: "none" }}
      >
        🥻
      </span>
      {product.badge && (
        <span
          className={[
            "absolute top-5 left-5 text-[11px] font-semibold uppercase tracking-wider h-7 px-3 rounded-full grid place-items-center z-10 backdrop-blur",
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
  );
}

export function AddToCartSection({ product }: { product: Product }) {
  const { add } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    add(product, qty);
    router.push("/shop/checkout");
  };

  return (
    <div className="mt-7 space-y-4">
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-muted-foreground">Quantity</span>
        <div className="flex items-center gap-1.5 rounded-full border border-border bg-card p-1">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="h-8 w-8 rounded-full grid place-items-center text-primary hover:bg-primary-soft transition-colors"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-10 text-center text-sm font-bold text-foreground">{qty}</span>
          <button
            onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
            className="h-8 w-8 rounded-full grid place-items-center text-primary hover:bg-primary-soft transition-colors"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={handleAdd}
          disabled={product.stock <= 0}
          className="flex-1 h-12 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary-soft transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {added ? (
            <>
              <Check className="h-5 w-5" />
              Added to cart
            </>
          ) : (
            <>
              <ShoppingBag className="h-5 w-5" />
              Add to cart
            </>
          )}
        </button>
        <button
          onClick={handleBuyNow}
          disabled={product.stock <= 0}
          className="flex-1 h-12 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary hover:text-primary transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
        >
          <Zap className="h-5 w-5" />
          Buy now
        </button>
      </div>
    </div>
  );
}
