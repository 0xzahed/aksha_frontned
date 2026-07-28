"use client";

import { useState } from "react";
import Link from "next/link";
import { CreditCard, Banknote, Wallet, Check, MapPin, Truck, ShieldCheck, Sparkles, PartyPopper } from "lucide-react";
import { useCart } from "../cart-context";

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const [placed, setPlaced] = useState(false);
  const [method, setMethod] = useState("card");

  const vat = subtotal * 0.15;
  const shipping = subtotal > 5000 ? 0 : 120;
  const total = subtotal + vat + shipping;

  if (placed) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20">
        <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-sm relative overflow-hidden">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary-soft/50" />
          <div className="absolute -left-12 -bottom-12 h-32 w-32 rounded-full bg-primary-soft/40" />
          <div className="relative">
            <div className="h-20 w-20 rounded-full bg-primary text-primary-foreground grid place-items-center mx-auto mb-5 ring-4 ring-ring">
              <Check className="h-10 w-10" />
            </div>
            <h1 className="text-2xl font-bold text-primary flex items-center justify-center gap-2">
              Order placed successfully!
              <PartyPopper className="h-6 w-6 text-primary" />
            </h1>
            <p className="text-muted-foreground mt-3 max-w-md mx-auto">
              Thank you for your purchase. Your order number is{" "}
              <span className="font-semibold text-primary">
                #ORD-{Math.floor(100000 + Math.random() * 900000)}
              </span>
              . We&apos;ll send a confirmation to your email and hand-pack your
              sarees with care.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mt-7">
              <Link
                href="/shop/orders"
                className="h-12 px-7 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary hover:text-primary transition-colors flex items-center justify-center"
              >
                View my orders
              </Link>
              <Link
                href="/shop/products"
                className="h-12 px-7 rounded-full border-2 border-primary/30 text-primary font-semibold hover:bg-primary-soft transition-colors flex items-center justify-center"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-primary">Your cart is empty</h1>
        <p className="text-muted-foreground mt-2">Add sarees before checking out.</p>
        <Link
          href="/shop/products"
          className="mt-6 inline-flex items-center gap-2 h-12 px-7 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary hover:text-primary transition-colors"
        >
          Browse sarees
        </Link>
      </div>
    );
  }

  const methods = [
    { id: "card", label: "Credit / debit card", icon: CreditCard },
    { id: "cash", label: "Cash on delivery", icon: Banknote },
    { id: "wallet", label: "Digital wallet", icon: Wallet },
  ];

  const inputCls =
    "w-full h-11 rounded-lg border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring focus:border-primary/40 transition-colors";
  const labelCls = "block text-[10px] font-semibold text-primary uppercase tracking-[0.15em] mb-1.5";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-1">
          Almost yours
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-primary">Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
        {/* Form */}
        <div className="space-y-6">
          {/* Shipping */}
          <section className="rounded-2xl border border-border bg-card p-6 space-y-5">
            <h2 className="text-lg font-semibold text-primary flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Shipping address
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Full name</label>
                <input defaultValue="Abu Zahed" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Phone</label>
                <input defaultValue="+880 1700 000000" className={inputCls} />
              </div>
              <div className="md:col-span-2">
                <label className={labelCls}>Address</label>
                <input defaultValue="House 12, Road 5, Dhanmondi" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>City</label>
                <input defaultValue="Dhaka" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Postal code</label>
                <input defaultValue="1209" className={inputCls} />
              </div>
            </div>
          </section>

          {/* Delivery */}
          <section className="rounded-2xl border border-border bg-card p-6 space-y-5">
            <h2 className="text-lg font-semibold text-primary flex items-center gap-2">
              <Truck className="h-5 w-5 text-primary" />
              Delivery method
            </h2>
            <div className="space-y-2.5">
              {[
                { id: "standard", label: "Standard delivery", desc: "2-3 business days", price: shipping === 0 ? "Free" : `৳${shipping.toLocaleString()}` },
                { id: "express", label: "Express delivery", desc: "Same day within Dhaka", price: "৳250" },
              ].map((d, i) => (
                <label
                  key={d.id}
                  className={[
                    "flex items-center gap-3 rounded-xl border px-4 py-3.5 cursor-pointer transition-all",
                    i === 0 ? "border-primary bg-primary-soft/40 ring-1 ring-primary/20" : "border-border hover:bg-primary-soft/20",
                  ].join(" ")}
                >
                  <input type="radio" name="delivery" defaultChecked={i === 0} className="accent-primary" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground">{d.label}</p>
                    <p className="text-xs text-muted-foreground">{d.desc}</p>
                  </div>
                  <span className="text-sm font-bold text-primary">{d.price}</span>
                </label>
              ))}
            </div>
          </section>

          {/* Payment */}
          <section className="rounded-2xl border border-border bg-card p-6 space-y-5">
            <h2 className="text-lg font-semibold text-primary flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              Payment method
            </h2>
            <div className="space-y-2.5">
              {methods.map((m) => (
                <label
                  key={m.id}
                  className={[
                    "flex items-center gap-3 rounded-xl border px-4 py-3.5 cursor-pointer transition-all",
                    method === m.id ? "border-primary bg-primary-soft/40 ring-1 ring-primary/20" : "border-border hover:bg-primary-soft/20",
                  ].join(" ")}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={method === m.id}
                    onChange={() => setMethod(m.id)}
                    className="accent-primary"
                  />
                  <span className="h-9 w-9 rounded-lg bg-primary-soft text-primary grid place-items-center shrink-0 ring-1 ring-ring">
                    <m.icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold text-foreground flex-1">{m.label}</span>
                </label>
              ))}
            </div>
            {method === "card" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                <div className="md:col-span-2">
                  <label className={labelCls}>Card number</label>
                  <input placeholder="1234 5678 9012 3456" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Expiry</label>
                  <input placeholder="MM / YY" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>CVC</label>
                  <input placeholder="123" className={inputCls} />
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Summary */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-6 space-y-4 sticky top-24 shadow-sm">
            <h2 className="text-lg font-semibold text-primary">Your order</h2>
            <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
              {items.map(({ product, qty }) => (
                <div key={product.id} className="flex items-center gap-3">
                  <span className="h-11 w-10 rounded-lg bg-primary-soft/30 grid place-items-center shrink-0 overflow-hidden">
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
                    <span className="text-lg" style={{ display: "none" }}>🥻</span>
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
                    <p className="text-xs text-muted-foreground">Qty {qty}</p>
                  </div>
                  <span className="text-sm font-bold text-primary">
                    ৳{(product.price * qty).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-3 space-y-2 text-sm">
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
              <div className="border-t border-border pt-3 flex justify-between text-base font-bold">
                <span className="text-foreground">Total</span>
                <span className="text-primary">৳{total.toLocaleString()}</span>
              </div>
            </div>
            <button
              onClick={() => {
                clear();
                setPlaced(true);
              }}
              className="w-full h-12 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary hover:text-primary transition-colors flex items-center justify-center gap-2 shadow-md"
            >
              <Sparkles className="h-4 w-4" />
              Place order · ৳{total.toLocaleString()}
            </button>
            <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              Secure checkout · By placing your order you agree to our terms
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
