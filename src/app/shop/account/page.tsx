"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Mail,
  Phone,
  Calendar,
  Edit3,
  Camera,
  Shield,
  Bell,
  Globe,
  Moon,
  Sun,
  KeyRound,
  Smartphone,
  Monitor,
  Tablet,
  LogOut,
  CheckCircle2,
  Clock,
  ShoppingBag,
  Heart,
  Star,
  Award,
  Zap,
  Gift,
  Truck,
  Package,
  ChevronRight,
  Sparkles,
  Crown,
  Home,
  Plus,
  Trash2,
  Eye,
} from "lucide-react";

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
const G7 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAbdQfqIZ9s10qrC1RNdw3oFQng_uaLMXIXkmHbFmpTg&s=10";
const G8 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt3y8zTGoU5_fOeIk3UoRMLMxswEqOKkHkcnrFy_VxjQ&s=10";
const G9 = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGtzsy0CYEYl8eU0wTDT_VwrVl0G-c5hAMPS6vewI29Q&s=10";

const stats = [
  { label: "Total orders", value: "12", icon: ShoppingBag },
  { label: "Total spent", value: "৳68,400", icon: Zap },
  { label: "Wishlist", value: "8", icon: Heart },
  { label: "Reward points", value: "3,420", icon: Gift },
];

const recentOrders = [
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
      { name: "Mysore Silk Saree - Purple", qty: 1, image: img(SAREE_COLORFUL) },
    ],
  },
];

const wishlist = [
  { name: "Banarasi Brocade Saree - Royal Blue", price: 9800, image: G7 },
  { name: "Designer Embroidered Saree - Maroon", price: 11200, image: G8 },
  { name: "Organza Designer Saree - Blush", price: 6800, image: G9 },
];

const addresses = [
  {
    label: "Home",
    name: "Ayesha Khan",
    line: "House 12, Road 5, Dhanmondi",
    city: "Dhaka 1209",
    phone: "+880 1700 123456",
    default: true,
  },
  {
    label: "Office",
    name: "Ayesha Khan",
    line: "Plot 88, Gulshan Avenue, Gulshan 1",
    city: "Dhaka 1212",
    phone: "+880 1700 123456",
    default: false,
  },
];

const badges = [
  { icon: Crown, label: "Gold member", desc: "Top 5% shopper" },
  { icon: Star, label: "Trendsetter", desc: "First to buy new arrivals" },
  { icon: Heart, label: "Saree lover", desc: "10+ sarees collected" },
  { icon: Award, label: "Loyal patron", desc: "2 years with Libas" },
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

export default function AccountPage() {
  const [tab, setTab] = useState<"orders" | "wishlist" | "addresses" | "settings">("orders");

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6">
        <Link href="/shop" className="hover:text-primary">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-primary font-medium">My account</span>
      </nav>

      {/* Profile header card */}
      <section className="rounded-3xl border border-border bg-card overflow-hidden mb-8 shadow-sm">
        {/* Banner */}
        <div className="h-32 bg-gradient-to-r from-primary via-primary to-[#5b1d3f] relative overflow-hidden">
          <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/15" />
          <div className="absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-primary/10" />
          <div className="absolute top-4 right-5 flex items-center gap-1.5 text-primary text-xs font-semibold uppercase tracking-[0.2em]">
            <Crown className="h-4 w-4" />
            Gold Member
          </div>
        </div>
        {/* Avatar + info */}
        <div className="px-6 pb-6 -mt-14 relative">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div className="flex items-end gap-4">
              <div className="relative">
                <div className="h-24 w-24 rounded-full bg-primary text-primary-foreground grid place-items-center text-3xl font-bold border-4 border-card ring-2 ring-ring">
                  AK
                </div>
                <button className="absolute bottom-1 right-1 h-7 w-7 rounded-full bg-primary text-primary-foreground grid place-items-center hover:bg-primary hover:text-primary transition-colors ring-2 ring-card">
                  <Camera className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="pb-1">
                <h1 className="text-xl font-bold text-foreground">Ayesha Khan</h1>
                <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-0.5">
                  <MapPin className="h-3.5 w-3.5" />
                  Dhaka, Bangladesh
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold h-6 px-2.5 rounded-full bg-primary-soft text-primary ring-1 ring-ring">
                    <Shield className="h-3 w-3" />
                    Verified
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold h-6 px-2.5 rounded-full bg-primary-soft text-primary ring-1 ring-ring">
                    <CheckCircle2 className="h-3 w-3" />
                    Premium
                  </span>
                </div>
              </div>
            </div>
            <button className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full border-2 border-primary/30 text-primary text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors">
              <Edit3 className="h-4 w-4" />
              Edit profile
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-4 flex items-center gap-3">
            <span className="h-11 w-11 rounded-full bg-primary-soft text-primary grid place-items-center shrink-0 ring-1 ring-ring">
              <s.icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-lg font-bold text-primary truncate">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Loyalty progress */}
      <section className="rounded-2xl border border-border bg-gradient-to-br from-primary to-[#5b1d3f] text-primary-foreground p-6 mb-8 relative overflow-hidden">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10" />
        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <span className="h-14 w-14 rounded-2xl bg-primary text-primary-foreground grid place-items-center shrink-0 shadow-lg">
              <Gift className="h-7 w-7" />
            </span>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-primary font-semibold">Libas Rewards</p>
              <h2 className="text-xl font-bold mt-0.5">3,420 points · Gold tier</h2>
              <p className="text-sm text-primary-foreground/70 mt-1">580 points to reach Platinum</p>
            </div>
          </div>
          <div className="w-full md:w-56">
            <div className="h-2.5 rounded-full bg-card/20 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-primary-foreground rounded-full" style={{ width: "85%" }} />
            </div>
            <div className="flex justify-between text-[10px] text-primary-foreground/60 mt-1.5 uppercase tracking-wider">
              <span>Gold</span>
              <span>Platinum</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 mb-6 border-b border-border overflow-x-auto">
        {[
          { id: "orders", label: "My orders", icon: Package },
          { id: "wishlist", label: "Wishlist", icon: Heart },
          { id: "addresses", label: "Addresses", icon: Home },
          { id: "settings", label: "Settings", icon: Bell },
        ].map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id as typeof tab)}
              className={[
                "relative inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold whitespace-nowrap transition-colors",
                active ? "text-primary" : "text-muted-foreground hover:text-primary",
              ].join(" ")}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
              {active && <span className="absolute -bottom-px left-0 right-0 h-0.5 bg-primary rounded-full" />}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      {tab === "orders" && (
        <div className="space-y-4">
          {recentOrders.map((o) => (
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
                <button className="text-sm text-primary font-semibold hover:underline">Track order</button>
                <button className="text-sm text-muted-foreground font-medium hover:text-primary transition-colors">Download invoice</button>
              </div>
            </div>
          ))}
          <div className="text-center pt-2">
            <Link
              href="/shop/orders"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full border-2 border-primary/30 text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              View all orders
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}

      {tab === "wishlist" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {wishlist.map((w) => (
            <div key={w.name} className="rounded-2xl border border-border bg-card overflow-hidden group hover:shadow-lg hover:shadow-primary/5 transition-all">
              <div className="aspect-[4/5] bg-primary-soft/30 relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={w.image}
                  alt={w.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    const t = e.currentTarget;
                    t.style.display = "none";
                    const fb = t.nextElementSibling as HTMLElement | null;
                    if (fb) fb.style.display = "grid";
                  }}
                />
                <span className="absolute inset-0 text-6xl grid place-items-center" style={{ display: "none" }}>🥻</span>
                <button className="absolute top-3 right-3 h-9 w-9 rounded-full bg-card/90 text-primary grid place-items-center hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm">
                  <Heart className="h-4 w-4 fill-current" />
                </button>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-semibold text-foreground line-clamp-2">{w.name}</h3>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-base font-bold text-primary">৳{w.price.toLocaleString()}</span>
                  <Link
                    href="/shop/products"
                    className="h-9 px-4 rounded-full bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary hover:text-primary transition-colors inline-flex items-center gap-1.5"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Add to cart
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "addresses" && (
        <div className="space-y-4">
          {addresses.map((a) => (
            <div key={a.label} className="rounded-2xl border border-border bg-card p-5 flex items-start gap-4">
              <span className="h-11 w-11 rounded-full bg-primary-soft text-primary grid place-items-center shrink-0 ring-1 ring-ring">
                <Home className="h-5 w-5" />
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-foreground">{a.label}</p>
                  {a.default && (
                    <span className="inline-flex items-center text-[10px] font-semibold h-5 px-2 rounded-full bg-primary-soft text-primary">
                      Default
                    </span>
                  )}
                </div>
                <p className="text-sm text-foreground mt-1">{a.name}</p>
                <p className="text-sm text-muted-foreground">{a.line}</p>
                <p className="text-sm text-muted-foreground">{a.city}</p>
                <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5" />
                  {a.phone}
                </p>
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                <button className="text-xs text-primary font-semibold hover:underline">Edit</button>
                {!a.default && (
                  <button className="text-xs text-muted-foreground font-medium hover:text-destructive transition-colors flex items-center gap-1">
                    <Trash2 className="h-3 w-3" />
                    Remove
                  </button>
                )}
              </div>
            </div>
          ))}
          <button className="w-full h-12 rounded-2xl border-2 border-dashed border-border text-primary font-semibold hover:bg-primary-soft/30 transition-colors flex items-center justify-center gap-2">
            <Plus className="h-5 w-5" />
            Add new address
          </button>
        </div>
      )}

      {tab === "settings" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal info */}
          <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <h2 className="text-lg font-semibold text-primary">Personal information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-semibold text-primary uppercase tracking-[0.15em] mb-1.5">Full name</label>
                <input defaultValue="Ayesha Khan" className="w-full h-11 rounded-lg border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring focus:border-primary/40" />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-primary uppercase tracking-[0.15em] mb-1.5">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input defaultValue="ayesha.khan@email.com" className="w-full h-11 rounded-lg border border-border bg-card pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring focus:border-primary/40" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-primary uppercase tracking-[0.15em] mb-1.5">Phone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input defaultValue="+92 300 1234567" className="w-full h-11 rounded-lg border border-border bg-card pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring focus:border-primary/40" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-primary uppercase tracking-[0.15em] mb-1.5">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input defaultValue="Dhaka, Bangladesh" className="w-full h-11 rounded-lg border border-border bg-card pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring focus:border-primary/40" />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-1">
              <button className="h-10 px-4 rounded-full border border-primary/30 text-sm font-medium text-primary hover:bg-primary-soft transition-colors">Cancel</button>
              <button className="h-10 px-5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary hover:text-primary transition-colors">Save changes</button>
            </div>
          </section>

          <div className="space-y-6">
            {/* Notifications */}
            <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
              <h2 className="text-lg font-semibold text-primary flex items-center gap-2">
                <Bell className="h-5 w-5 text-primary" />
                Notifications
              </h2>
              <div className="space-y-3">
                {[
                  { icon: Bell, label: "Email notifications", on: true },
                  { icon: ShoppingBag, label: "Order updates", on: true },
                  { icon: Gift, label: "Rewards & offers", on: true },
                  { icon: Sparkles, label: "New arrivals", on: false },
                ].map((n) => (
                  <label key={n.label} className="flex items-center justify-between cursor-pointer">
                    <span className="flex items-center gap-2.5 text-sm text-foreground">
                      <n.icon className="h-4 w-4 text-muted-foreground" />
                      {n.label}
                    </span>
                    <span className={`relative inline-flex h-5 w-9 rounded-full transition-colors ${n.on ? "bg-primary" : "bg-muted"}`}>
                      <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-card transition-all ${n.on ? "right-0.5" : "left-0.5"}`} />
                    </span>
                  </label>
                ))}
              </div>
            </section>

            {/* Security */}
            <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
              <h2 className="text-lg font-semibold text-primary flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Security
              </h2>
              <div className="space-y-2.5">
                <div className="flex items-center gap-3 rounded-xl border border-border px-4 py-3">
                  <span className="h-9 w-9 rounded-lg bg-primary-soft text-primary grid place-items-center shrink-0 ring-1 ring-ring">
                    <KeyRound className="h-4 w-4" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground">Password</p>
                    <p className="text-xs text-muted-foreground">Last changed 2 weeks ago</p>
                  </div>
                  <button className="text-sm text-primary font-semibold hover:underline">Change</button>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-border px-4 py-3">
                  <span className="h-9 w-9 rounded-lg bg-primary-soft text-primary grid place-items-center shrink-0 ring-1 ring-ring">
                    <Smartphone className="h-4 w-4" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground">Two-factor auth</p>
                    <p className="text-xs text-muted-foreground">Enabled via authenticator</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    On
                  </span>
                </div>
              </div>
              <div className="border-t border-border pt-4 space-y-3">
                <div>
                  <label className="block text-[10px] font-semibold text-primary uppercase tracking-[0.15em] mb-1.5 flex items-center gap-1.5">
                    <Globe className="h-3.5 w-3.5" />
                    Language
                  </label>
                  <select className="w-full h-11 rounded-lg border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring">
                    <option>English</option>
                    <option>বাংলা (Bangla)</option>
                  </select>
                </div>
              </div>
              <button className="w-full h-10 rounded-full border border-destructive/30 text-destructive text-sm font-medium hover:bg-destructive/10 flex items-center justify-center gap-2 transition-colors">
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </section>
          </div>
        </div>
      )}

      {/* Achievements */}
      <section className="mt-10">
        <div className="mb-5">
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-1">Your milestones</p>
          <h2 className="text-xl font-bold text-primary">Achievements</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((b) => (
            <div key={b.label} className="rounded-2xl border border-border bg-card p-5 text-center hover:border-primary/40 transition-colors">
              <span className="h-12 w-12 rounded-full bg-primary-soft text-primary grid place-items-center mx-auto mb-3 ring-1 ring-ring">
                <b.icon className="h-6 w-6" />
              </span>
              <p className="text-sm font-bold text-foreground">{b.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Member since */}
      <section className="mt-8 rounded-2xl border border-border bg-gradient-to-br from-primary-soft to-card p-6 flex items-center gap-4">
        <span className="h-12 w-12 rounded-full bg-primary text-primary-foreground grid place-items-center shrink-0">
          <Calendar className="h-6 w-6" />
        </span>
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-semibold">Member since</p>
          <p className="text-xl font-bold text-primary">January 2024</p>
          <p className="text-sm text-muted-foreground">You&apos;ve been with Libas for 2 years and 6 months.</p>
        </div>
      </section>
    </div>
  );
}
