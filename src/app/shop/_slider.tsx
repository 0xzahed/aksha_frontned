"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

type Slide = {
  id: number;
  image: string;
  badge: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  gradient: string;
};

const img = (id: string, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const slides: Slide[] = [
  {
    id: 1,
    image: img("photo-1619516388835-2b60acc4049e"),
    badge: "New arrival",
    title: "Pure Kanjivaram & Banarasi silk sarees",
    subtitle: "Handwoven heritage silk with gold zari — for weddings, festivals, and timeless elegance.",
    cta: "Shop silk sarees",
    href: "/shop/products",
    gradient: "from-primary to-primary/60",
  },
  {
    id: 2,
    image: img("photo-1610030468706-9a6dbad49b0a"),
    badge: "Heritage craft",
    title: "Heritage weaves — handcrafted by master artisans",
    subtitle: "Traditional Jamdani & handloom motifs on premium cotton and silk. Centuries of artisanal legacy in every drape.",
    cta: "Explore heritage",
    href: "/shop/products",
    gradient: "from-[#be185d] to-[#be185d]/60",
  },
  {
    id: 3,
    image: img("photo-1692992193981-d3d92fabd9cb"),
    badge: "Limited time",
    title: "Up to 25% off designer sarees",
    subtitle: "Embroidered, organza & georgette designer pieces — stone work, sequins, and modern drapes.",
    cta: "Shop the sale",
    href: "/shop/products",
    gradient: "from-[#7c3aed] to-[#7c3aed]/60",
  },
  {
    id: 4,
    image: img("photo-1732709470611-670308da8c5e"),
    badge: "Everyday essentials",
    title: "Soft cotton & linen sarees for daily wear",
    subtitle: "Breathable, easy to drape, and machine washable. Pastels, block prints, and ikat borders.",
    cta: "Discover cotton",
    href: "/shop/products",
    gradient: "from-[#d97706] to-[#d97706]/60",
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = slides.length;

  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total]);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + total) % total), [total]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 3500);
    return () => clearInterval(t);
  }, [next, paused]);

  return (
    <div
      className="relative rounded-3xl overflow-hidden h-[300px] sm:h-[400px] lg:h-[440px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      <div className="relative h-full">
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={[
              "absolute inset-0 transition-opacity duration-700 ease-in-out",
              i === current ? "opacity-100" : "opacity-0 pointer-events-none",
            ].join(" ")}
          >
            <div className={`h-full w-full bg-gradient-to-br ${s.gradient} flex items-center`}>
              <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 w-full grid grid-cols-1 lg:grid-cols-[1fr_320px] items-center gap-6">
                <div className="text-primary-foreground max-w-lg">
                  <span className="inline-block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] bg-primary text-primary-foreground rounded-full px-3 py-1 mb-3 sm:mb-4">
                    {s.badge}
                  </span>
                  <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight">
                    {s.title}
                  </h2>
                  <p className="text-xs sm:text-base opacity-90 mt-2 sm:mt-3 max-w-md line-clamp-3 sm:line-clamp-none">
                    {s.subtitle}
                  </p>
                  <Link
                    href={s.href}
                    className="mt-4 sm:mt-6 inline-flex items-center gap-2 h-10 sm:h-11 px-5 sm:px-6 rounded-full bg-card text-primary font-semibold text-xs sm:text-sm hover:bg-primary transition-colors"
                  >
                    {s.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="hidden lg:block relative h-[300px] rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white/20">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const t = e.currentTarget;
                      t.style.display = "none";
                      const fb = t.nextElementSibling as HTMLElement | null;
                      if (fb) fb.style.display = "grid";
                    }}
                  />
                  <span
                    className="absolute inset-0 text-7xl grid place-items-center bg-white/10"
                    style={{ display: "none" }}
                  >
                    🥻
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur grid place-items-center text-white transition-colors z-10"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur grid place-items-center text-white transition-colors z-10"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={[
              "h-2 rounded-full transition-all",
              i === current ? "w-6 sm:w-7 bg-white" : "w-2 bg-white/50 hover:bg-white/80",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  );
}
