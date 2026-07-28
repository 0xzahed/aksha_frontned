import Link from "next/link";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
  Sparkles,
  Flame,
  Heart,
  Gem,
  Crown,
  PartyPopper,
} from "lucide-react";
import { ProductCard } from "./_store";
import { HeroSlider } from "./_slider";
import { FlashSale } from "./_flash-sale";
import { categories, getFeatured, products } from "../../data/products";

export default function ShopHome() {
  const featured = getFeatured();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      {/* Hero slider */}
      <section className="py-6 lg:py-8">
        <HeroSlider />
      </section>

      {/* Categories (right under slider) */}
      <section className="py-8">
        <div className="flex items-baseline justify-between mb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-1">
              Browse
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-primary">
              Shop by category
            </h2>
          </div>
          <Link
            href="/shop/products"
            className="text-sm text-primary font-medium hover:underline flex items-center gap-1"
          >
            View all
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((c) => (
            <Link
              key={c.name}
              href="/shop/products"
              className="rounded-2xl border border-border bg-card p-5 text-center hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all group"
            >
              <span className="text-4xl block group-hover:scale-110 transition-transform duration-300">
                {c.icon}
              </span>
              <p className="text-sm font-semibold mt-3 text-foreground">{c.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{c.count} weaves</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Flash sale */}
      <FlashSale />

      {/* Featured products strip */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8">
        {featured.slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </section>

      {/* Trust badges */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8">
        {[
          { icon: Truck, title: "Fast delivery", desc: "Same day in Dhaka" },
          { icon: ShieldCheck, title: "Secure payment", desc: "100% protected" },
          { icon: RotateCcw, title: "Easy returns", desc: "7-day policy" },
          { icon: Headphones, title: "24/7 support", desc: "Always here" },
        ].map((b) => (
          <div
            key={b.title}
            className="rounded-2xl border border-border bg-card p-4 flex items-center gap-3"
          >
            <span className="h-11 w-11 rounded-full bg-primary-soft text-primary grid place-items-center shrink-0 ring-1 ring-ring">
              <b.icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground">{b.title}</p>
              <p className="text-xs text-muted-foreground">{b.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Trusted by (inspired by Pakistani saree sites) */}
      <section className="py-8 text-center">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
          <div className="flex items-center gap-2.5">
            <Heart className="h-5 w-5 text-primary fill-primary" />
            <div className="text-left">
              <p className="text-2xl font-bold text-primary">50,000+</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Happy clients</p>
            </div>
          </div>
          <div className="hidden sm:block h-10 w-px bg-border" />
          <div className="flex items-center gap-2.5">
            <Gem className="h-5 w-5 text-primary" />
            <div className="text-left">
              <p className="text-2xl font-bold text-primary">1,200+</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Unique designs</p>
            </div>
          </div>
          <div className="hidden sm:block h-10 w-px bg-border" />
          <div className="flex items-center gap-2.5">
            <Crown className="h-5 w-5 text-primary" />
            <div className="text-left">
              <p className="text-2xl font-bold text-primary">4.9★</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Average rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Occasion (inspired by The Saari Girl) */}
      <section className="py-10">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-1">
            Find your moment
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-primary">
            Shop by occasion
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Crown, label: "Bridal", desc: "Wedding & engagement", tone: "from-primary to-primary/70" },
            { icon: PartyPopper, label: "Festive", desc: "Eid & celebrations", tone: "from-[#be185d] to-[#be185d]/70" },
            { icon: Gem, label: "Designer", desc: "Party & reception", tone: "from-[#7c3aed] to-[#7c3aed]/70" },
            { icon: Sparkles, label: "Everyday", desc: "Office & casual", tone: "from-[#d97706] to-[#d97706]/70" },
          ].map((o) => (
            <Link
              key={o.label}
              href="/shop/products"
              className={`group relative rounded-2xl bg-gradient-to-br ${o.tone} text-primary-foreground p-6 overflow-hidden hover:shadow-lg hover:shadow-primary/10 transition-all`}
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary-foreground/10" />
              <o.icon className="h-7 w-7 mb-3 relative" />
              <p className="text-base font-bold relative">{o.label}</p>
              <p className="text-xs text-primary-foreground/70 mt-0.5 relative">{o.desc}</p>
              <span className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 translate-x-2 transition-all">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="py-10">
        <div className="flex items-baseline justify-between mb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-1">
              Curated picks
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-primary">
              Featured sarees
            </h2>
          </div>
          <Link
            href="/shop/products"
            className="text-sm text-primary font-medium hover:underline flex items-center gap-1"
          >
            View all
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Promo banner */}
      <section className="py-10">
        <div className="relative rounded-3xl bg-primary text-primary-foreground p-8 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-6 overflow-hidden">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/10" />
          <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-primary/10" />
          <div className="relative">
            <p className="text-xs font-semibold text-primary uppercase tracking-[0.2em] flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              Limited time
            </p>
            <h2 className="text-2xl lg:text-3xl font-bold tracking-tight mt-3 max-w-xl">
              Up to 25% off silk &amp; designer sarees this week
            </h2>
            <p className="text-primary-foreground/70 mt-3 max-w-md">
              Heritage weaves and modern designer pieces — Kanjivaram, Banarasi,
              organza &amp; more. Offer ends soon.
            </p>
          </div>
          <Link
            href="/shop/products"
            className="relative inline-flex items-center gap-2 h-12 px-7 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-95 transition-opacity shrink-0 shadow-lg"
          >
            Shop the sale
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* New arrivals */}
      <section className="py-10">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-1">
            Just landed
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-primary">
            New &amp; popular
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.slice(6, 12).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
