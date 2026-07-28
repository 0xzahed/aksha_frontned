import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Star, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { getProduct, products } from "../../../../data/products";
import { ProductCard } from "../../_store";
import { AddToCartSection, ProductImage } from "./_client";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return params.then((resolved) => {
    const product = getProduct(resolved.id);
    if (!product) notFound();

    const related = products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6">
          <Link href="/shop" className="hover:text-primary">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/shop/products" className="hover:text-primary">Sarees</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-primary font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <ProductImage product={product} />

          {/* Info */}
          <div className="flex flex-col">
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              {product.category}
            </p>
            <h1 className="text-3xl font-bold tracking-tight mt-1.5 text-foreground">{product.name}</h1>
            <div className="flex items-center gap-2 mt-3">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className={[
                      "h-4 w-4",
                      i <= Math.round(product.rating)
                        ? "fill-warning text-warning"
                        : "text-border",
                    ].join(" ")}
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-foreground">{product.rating}</span>
              <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
            </div>

            <div className="flex items-baseline gap-3 mt-6">
              <span className="text-3xl font-bold text-primary">৳{product.price.toLocaleString()}</span>
              {product.oldPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  ৳{product.oldPrice.toLocaleString()}
                </span>
              )}
              {product.oldPrice && (
                <span className="text-sm font-semibold text-primary bg-primary-soft px-2.5 py-1 rounded-full">
                  Save ৳{(product.oldPrice - product.price).toLocaleString()}
                </span>
              )}
            </div>

            <p className="text-muted-foreground mt-6 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-6">
              <p className="text-sm">
                <span className="text-muted-foreground">Availability: </span>
                {product.stock > 0 ? (
                  <span className="text-primary font-medium">In stock ({product.stock} pieces)</span>
                ) : (
                  <span className="text-destructive font-medium">Out of stock</span>
                )}
              </p>
            </div>

            <AddToCartSection product={product} />

            {/* Trust */}
            <div className="grid grid-cols-3 gap-3 mt-8 pt-6 border-t border-border">
              {[
                { icon: Truck, label: "Fast delivery" },
                { icon: ShieldCheck, label: "Secure payment" },
                { icon: RotateCcw, label: "7-day returns" },
              ].map((t) => (
                <div key={t.label} className="text-center">
                  <span className="h-11 w-11 rounded-full bg-primary-soft text-primary grid place-items-center mx-auto mb-2 ring-1 ring-ring">
                    <t.icon className="h-5 w-5" />
                  </span>
                  <p className="text-xs text-muted-foreground">{t.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-20">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-1">
                Pair it with
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-primary">You might also like</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    );
  });
}
