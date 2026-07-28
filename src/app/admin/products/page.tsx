import { Plus, Search, Package, Filter } from "lucide-react";
import { PageShell, PageHeader } from "../_shell";

const products = [
  { name: "Aluminum tray 30cm", sku: "ALM-030", category: "Kitchenware", stock: 42, price: 12.5 },
  { name: "Aluminum pan 40cm", sku: "ALM-040", category: "Kitchenware", stock: 18, price: 22.0 },
  { name: "Aluminum foil 25m", sku: "ALM-F25", category: "Kitchenware", stock: -2, price: 14.0 },
  { name: "Pepper mill 200g", sku: "SPC-PM2", category: "Spices", stock: 30, price: 18.0 },
  { name: "Cling film 100m", sku: "CLF-100", category: "Kitchenware", stock: 0, price: 9.0 },
  { name: "Baking paper 10m", sku: "BAK-010", category: "Kitchenware", stock: 25, price: 7.5 },
  { name: "Sea salt 500g", sku: "SPC-SS5", category: "Spices", stock: 60, price: 6.0 },
  { name: "Garlic powder 100g", sku: "SPC-GP1", category: "Spices", stock: 2, price: 11.0 },
];

export default function ProductsPage() {
  return (
    <PageShell>
      <PageHeader title="Products" subtitle="Catalog" />
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search products…"
              className="w-full h-10 rounded-lg border border-border bg-card pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex gap-3">
            <button className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg border border-border text-sm font-medium hover:bg-muted">
              <Filter className="h-4 w-4" />
              Filter
            </button>
            <button className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-95">
              <Plus className="h-4 w-4" />
              Add product
            </button>
          </div>
        </div>

        <div className="hidden md:block rounded-2xl border border-border bg-card overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground uppercase tracking-wide">
                <th className="px-4 py-3 font-semibold">Product</th>
                <th className="px-4 py-3 font-semibold">SKU</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold text-right">Stock</th>
                <th className="px-4 py-3 font-semibold text-right">Price</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.sku} className="border-b border-border last:border-0 hover:bg-muted/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="h-9 w-9 rounded-lg bg-primary-soft text-primary grid place-items-center shrink-0">
                        <Package className="h-4 w-4" />
                      </span>
                      <span className="font-medium">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{p.sku}</td>
                  <td className="px-4 py-3 text-muted-foreground">{p.category}</td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={[
                        "font-medium",
                        p.stock <= 0
                          ? "text-destructive"
                          : p.stock <= 5
                            ? "text-warning"
                            : "",
                      ].join(" ")}
                    >
                      {p.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-medium">
                    {p.price.toFixed(2)} SAR
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="md:hidden space-y-3">
          {products.map((p) => (
            <div key={p.sku} className="rounded-2xl border border-border bg-card p-4 space-y-3">
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-lg bg-primary-soft text-primary grid place-items-center shrink-0">
                  <Package className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold truncate">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.sku} · {p.category}</p>
                </div>
                <p className="text-sm font-bold shrink-0">{p.price.toFixed(2)} SAR</p>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Stock</span>
                <span className={[
                  "font-semibold",
                  p.stock <= 0 ? "text-destructive" : p.stock <= 5 ? "text-warning" : "",
                ].join(" ")}>{p.stock}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
