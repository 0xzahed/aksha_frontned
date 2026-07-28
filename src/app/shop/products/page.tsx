"use client";

import { useState, useMemo } from "react";
import { SlidersHorizontal, Search, X } from "lucide-react";
import { ProductCard } from "../_store";
import { products, categories } from "../../../data/products";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top rated" },
];

export default function ProductsPage() {
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(20000);

  const toggleCat = (c: string) => {
    setSelectedCats((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );
  };

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (selectedCats.length && !selectedCats.includes(p.category)) return false;
      if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
      if (p.price > maxPrice) return false;
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [selectedCats, query, sort, maxPrice]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-1">
          Collection
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-primary">All sarees</h1>
        <p className="text-muted-foreground mt-1">{filtered.length} weaves available</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-8">
        {/* Filters sidebar */}
        <aside className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-5 sticky top-24">
            <div className="flex items-center gap-2 mb-4">
              <SlidersHorizontal className="h-4 w-4 text-primary" />
              <h2 className="text-sm font-semibold text-foreground">Filters</h2>
            </div>

            <div className="space-y-3">
              <label className="block text-[10px] font-semibold text-primary uppercase tracking-[0.15em]">
                Search
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search sarees…"
                  className="w-full h-10 rounded-lg border border-border bg-card pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring focus:border-primary/40"
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-5">
              <p className="text-[10px] font-semibold text-primary uppercase tracking-[0.15em]">
                Category
              </p>
              {categories.map((c) => (
                <label key={c.name} className="flex items-center gap-2.5 text-sm cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={selectedCats.includes(c.name)}
                    onChange={() => toggleCat(c.name)}
                    className="h-4 w-4 rounded border-border accent-primary"
                  />
                  <span className="flex-1 text-foreground group-hover:text-primary transition-colors">{c.name}</span>
                  <span className="text-xs text-muted-foreground">{c.count}</span>
                </label>
              ))}
            </div>

            <div className="space-y-2 pt-5">
              <p className="text-[10px] font-semibold text-primary uppercase tracking-[0.15em]">
                Max price
              </p>
              <input
                type="range"
                min={1000}
                max={20000}
                step={500}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-primary"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>৳1,000</span>
                <span className="font-semibold text-primary">৳{maxPrice.toLocaleString()}</span>
              </div>
            </div>

            {(selectedCats.length > 0 || query || maxPrice < 20000) && (
              <button
                onClick={() => {
                  setSelectedCats([]);
                  setQuery("");
                  setMaxPrice(20000);
                }}
                className="w-full mt-5 h-9 rounded-lg border border-primary/30 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center gap-1.5"
              >
                <X className="h-3.5 w-3.5" />
                Clear filters
              </button>
            )}
          </div>
        </aside>

        {/* Product grid */}
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filtered.length}</span> of {products.length}
            </p>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-10 rounded-lg border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring focus:border-primary/40"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card min-h-[300px] flex flex-col items-center justify-center text-center px-6">
              <div className="h-14 w-14 rounded-full bg-primary-soft text-primary grid place-items-center mb-3">
                <Search className="h-6 w-6" />
              </div>
              <p className="font-semibold text-foreground">No sarees match your filters</p>
              <p className="text-sm text-muted-foreground mt-1">
                Try adjusting your search or clearing filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
