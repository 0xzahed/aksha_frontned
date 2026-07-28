"use client";

import Link from "next/link";
import { Package, Truck, CheckCircle2, Clock, ShoppingBag } from "lucide-react";
import { useCart } from "../cart-context";

const img = (id: string, w = 200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const SAREE_RED_WHITE    = "photo-1619516388835-2b60acc4049e";
const SAREE_HIJAB_BROWN  = "photo-1610030468706-9a6dbad49b0a";
const SAREE_PINK_PORCH   = "photo-1732709470611-670308da8c5e";
const SAREE_GREEN_FLORAL = "photo-1610030469825-fe474466db75";
const SAREE_COLORFUL     = "photo-1692992193981-d3d92fabd9cb";
const SAREE_BLUE_FLORAL  = "photo-1610189335437-3cbce21d9d5f";
const SAREE_RED_BENCH    = "photo-1774434923581-91ed9d8ee79b";
const SAREE_YELLOW_RED   = "photo-1610189337543-1c5d8e64f574";
const SAREE_RED_BEACH    = "photo-1785155964371-1917d882efde";
const G4 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5vDXdNq66vHRW4XAHnCy6WC94etVHowDe4zrgqScR-Q&s=10";
const G5 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtVPowbdjv6zPHIisJWQRDeWom7Yxdl_DbWsMWgbfjLw&s=10";
const G6 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnriBtVaRYMkFin_2OBWQErptokpQ3bEp68dxu9ZmLKA&s=10";
const G7 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAbdQfqIZ9s10qrC1RNdw3oFQng_uaLMXIXkmHbFmpTg&s=10";
const G8 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt3y8zTGoU5_fOeIk3UoRMLMxswEqOKkHkcnrFy_VxjQ&s=10";

const orders = [
  {
    id: "ORD-482913",
    date: "27 Jul 2026",
    status: "Delivered",
    total: 31400,
    items: [
      { name: "Pure Kanjivaram Silk Saree - Red & Gold", qty: 1, image: img(SAREE_RED_WHITE) },
      { name: "Dhakai Jamdani Saree - White & Red", qty: 2, image: img(SAREE_HIJAB_BROWN) },
      { name: "Soft Cotton Saree - Pastel Pink", qty: 1, image: img(SAREE_PINK_PORCH) },
    ],
  },
  {
    id: "ORD-482740",
    date: "22 Jul 2026",
    status: "In transit",
    total: 15600,
    items: [
      { name: "Tussar Silk Saree - Olive Green", qty: 1, image: img(SAREE_GREEN_FLORAL) },
      { name: "Georgette Designer Saree - Black", qty: 2, image: img(SAREE_COLORFUL) },
    ],
  },
  {
    id: "ORD-482512",
    date: "15 Jul 2026",
    status: "Processing",
    total: 8900,
    items: [
      { name: "Mysore Silk Saree - Purple", qty: 1, image: G4 },
      { name: "Chanderi Cotton Saree - Sky Blue", qty: 1, image: G5 },
    ],
  },
  {
    id: "ORD-482098",
    date: "02 Jul 2026",
    status: "Delivered",
    total: 42200,
    items: [
      { name: "Banarasi Brocade Saree - Royal Blue", qty: 2, image: img(SAREE_BLUE_FLORAL) },
      { name: "Designer Embroidered Saree - Maroon", qty: 1, image: img(SAREE_RED_BENCH) },
      { name: "Organza Designer Saree - Blush", qty: 1, image: G6 },
    ],
  },
];

function statusBadge(status: string) {
  const map: Record<string, { cls: string; icon: typeof Package }> = {
    Delivered: { cls: "bg-primary-soft text-primary ring-1 ring-ring", icon: CheckCircle2 },
    "In transit": { cls: "bg-primary-soft text-primary ring-1 ring-ring", icon: Truck },
    Processing: { cls: "bg-card text-muted-foreground ring-1 ring-ring", icon: Clock },
  };
  const cfg = map[status] ?? map.Processing;
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold h-7 px-3 rounded-full ${cfg.cls}`}>
      <Icon className="h-3.5 w-3.5" />
      {status}
    </span>
  );
}

export default function OrdersPage() {
  const { count } = useCart();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-1">
          Your journey
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-primary">My orders</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back, Abu Zahed. You have {orders.length} orders.
        </p>
      </div>

      {/* Quick stat */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        {[
          { label: "Total orders", value: orders.length, icon: ShoppingBag },
          { label: "In cart", value: count, icon: Package },
          {
            label: "Delivered",
            value: orders.filter((o) => o.status === "Delivered").length,
            icon: CheckCircle2,
          },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-4 flex items-center gap-3">
            <span className="h-11 w-11 rounded-full bg-primary-soft text-primary grid place-items-center shrink-0 ring-1 ring-ring">
              <s.icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-lg font-bold text-primary">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Orders list */}
      <div className="space-y-4">
        {orders.map((o) => (
          <div key={o.id} className="rounded-2xl border border-border bg-card overflow-hidden hover:shadow-lg hover:shadow-primary/5 transition-shadow">
            <div className="flex items-center justify-between flex-wrap gap-3 px-5 py-4 border-b border-border bg-primary-soft/20">
              <div className="flex items-center gap-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.15em] text-primary font-semibold">Order</p>
                  <p className="text-sm font-bold text-foreground">#{o.id}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.15em] text-primary font-semibold">Date</p>
                  <p className="text-sm font-medium text-foreground">{o.date}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.15em] text-primary font-semibold">Total</p>
                  <p className="text-sm font-bold text-primary">৳{o.total.toLocaleString()}</p>
                </div>
              </div>
              {statusBadge(o.status)}
            </div>
            <div className="px-5 py-4 space-y-3">
              {o.items.map((it, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="h-11 w-10 rounded-lg bg-primary-soft/30 grid place-items-center shrink-0 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={it.image}
                      alt={it.name}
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
                    <p className="text-sm font-medium text-foreground truncate">{it.name}</p>
                    <p className="text-xs text-muted-foreground">Quantity: {it.qty}</p>
                  </div>
                  {o.status === "Delivered" && (
                    <Link
                      href="/shop/products"
                      className="text-xs text-primary font-semibold hover:underline"
                    >
                      Buy again
                    </Link>
                  )}
                </div>
              ))}
            </div>
            <div className="px-5 py-3 border-t border-border flex items-center justify-between gap-3">
              <button className="text-sm text-primary font-semibold hover:underline">
                Track order
              </button>
              <button className="text-sm text-muted-foreground font-medium hover:text-primary transition-colors">
                Download invoice
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/shop/products"
          className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary hover:text-primary transition-colors shadow-md"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
