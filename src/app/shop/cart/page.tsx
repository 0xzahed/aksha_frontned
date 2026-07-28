"use client";

import Link from "next/link";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, ArrowLeft, Sparkles } from "lucide-react";
import { useCart } from "../cart-context";

export default function CartPage() {
  const { items, setQty, remove, subtotal, clear } = useCart();
  const vat = subtotal * 0.15;
  const shipping = subtotal > 5000 ? 0 : 120;
  const total = subtotal + vat + shipping;

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
        <div className="rounded-3xl border border-dashed border-border bg-card min-h-[420px] flex flex-col items-center justify-center text-center px-6">
          <div className="h-20 w-20 rounded-full bg-primary-soft text-primary grid place-items-center mb-5 ring-1 ring-ring">
            <ShoppingBag className="h-9 w-9" />
          </div>
          <h1 className="text-2xl font-bold text-primary">Your cart is empty</h1>
          <p className="text-muted-foreground mt-2 max-w-sm">
            Looks like you haven&apos;t added any sarees yet. Browse our
            collection and find a weave you love.
          </p>
          <Link
            href="/shop/products"
            className="mt-7 inline-flex items-center gap-2 h-12 px-7 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary hover:text-primary transition-colors"
          >
            Start shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-baseline justify-between mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-1">
            Your selection
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-primary">Shopping cart</h1>
          <p className="text-muted-foreground mt-1">{items.length} saree(s) in your cart</p>
        </div>
        <button
          onClick={clear}
          className="text-sm text-muted-foreground font-medium hover:text-destructive transition-colors"
        >
          Clear cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
        {/* Items */}
        <div className="space-y-3">
          {items.map(({ product, qty }) => (
            <div
              key={product.id}
              className="rounded-2xl border border-border bg-card p-4 flex items-center gap-4 hover:border-primary/40 transition-colors"
            >
              <Link
                href={`/shop/products/${product.id}`}
                className="h-24 w-20 rounded-xl bg-primary-soft/30 grid place-items-center shrink-0 overflow-hidden"
              >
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
                <span className="text-3xl" style={{ display: "none" }}>🥻</span>
              </Link>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] uppercase tracking-[0.15em] text-primary font-semibold">
                  {product.category}
                </p>
                <Link href={`/shop/products/${product.id}`}>
                  <h3 className="text-sm font-semibold text-foreground hover:text-primary transition-colors mt-0.5">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-sm font-bold text-primary mt-1.5">
                  ৳{product.price.toLocaleString()}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2.5 shrink-0">
                <div className="flex items-center gap-1 rounded-full border border-border bg-card p-0.5">
                  <button
                    onClick={() => setQty(product.id, qty - 1)}
                    className="h-7 w-7 rounded-full grid place-items-center text-primary hover:bg-primary-soft transition-colors"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-7 text-center text-sm font-bold text-foreground">{qty}</span>
                  <button
                    onClick={() => setQty(product.id, qty + 1)}
                    className="h-7 w-7 rounded-full grid place-items-center text-primary hover:bg-primary-soft transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-foreground">
                    ৳{(product.price * qty).toLocaleString()}
                  </span>
                  <button
                    onClick={() => remove(product.id)}
                    className="h-8 w-8 rounded-full grid place-items-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                    aria-label="Remove"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <Link
            href="/shop/products"
            className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline mt-3"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Continue shopping
          </Link>
        </div>

        {/* Summary */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-6 space-y-4 sticky top-24 shadow-sm">
            <h2 className="text-lg font-semibold text-primary">Order summary</h2>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold text-foreground">৳{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">VAT (15%)</span>
                <span className="font-semibold text-foreground">৳{vat.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-semibold text-foreground">
                  {shipping === 0 ? "Free" : `৳${shipping.toLocaleString()}`}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-primary bg-primary-soft/60 rounded-lg p-2.5 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-primary shrink-0" />
                  Add ৳{(5000 - subtotal).toLocaleString()} more for free shipping!
                </p>
              )}
              <div className="border-t border-border pt-3 flex justify-between text-base font-bold">
                <span className="text-foreground">Total</span>
                <span className="text-primary">৳{total.toLocaleString()}</span>
              </div>
            </div>
            <Link
              href="/shop/checkout"
              className="w-full h-12 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary hover:text-primary transition-colors flex items-center justify-center gap-2 shadow-md"
            >
              Proceed to checkout
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
