import { PackagePlus, Search, AlertTriangle, Box } from "lucide-react";
import { PageShell, PageHeader } from "../_shell";

const items = [
  { name: "Aluminum tray 30cm", sku: "ALM-030", onHand: 42, reorder: 5, value: 525.0 },
  { name: "Aluminum pan 40cm", sku: "ALM-040", onHand: 18, reorder: 5, value: 396.0 },
  { name: "Aluminum foil 25m", sku: "ALM-F25", onHand: -2, reorder: 5, value: -28.0 },
  { name: "Pepper mill 200g", sku: "SPC-PM2", onHand: 30, reorder: 5, value: 540.0 },
  { name: "Cling film 100m", sku: "CLF-100", onHand: 0, reorder: 5, value: 0.0 },
  { name: "Baking paper 10m", sku: "BAK-010", onHand: 25, reorder: 5, value: 187.5 },
  { name: "Garlic powder 100g", sku: "SPC-GP1", onHand: 2, reorder: 5, value: 22.0 },
];

const totalValue = items.reduce((s, i) => s + i.value, 0);
const lowCount = items.filter((i) => i.onHand <= i.reorder).length;

export default function StockPage() {
  return (
    <PageShell>
      <PageHeader title="Stock" subtitle="Inventory levels" />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-border bg-card p-4 flex items-start gap-3">
          <span className="h-10 w-10 rounded-full bg-primary-soft text-primary grid place-items-center shrink-0">
            <Box className="h-[18px] w-[18px]" />
          </span>
          <div>
            <p className="text-xs text-muted-foreground">Stock value (at cost)</p>
            <p className="text-lg font-semibold mt-1">{totalValue.toFixed(2)} SAR</p>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4 flex items-start gap-3">
          <span className="h-10 w-10 rounded-full bg-warning-soft text-warning grid place-items-center shrink-0">
            <AlertTriangle className="h-[18px] w-[18px]" />
          </span>
          <div>
            <p className="text-xs text-muted-foreground">Low / out of stock</p>
            <p className="text-lg font-semibold mt-1">{lowCount}</p>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4 flex items-start gap-3">
          <span className="h-10 w-10 rounded-full bg-primary-soft text-primary grid place-items-center shrink-0">
            <PackagePlus className="h-[18px] w-[18px]" />
          </span>
          <div>
            <p className="text-xs text-muted-foreground">SKUs tracked</p>
            <p className="text-lg font-semibold mt-1">{items.length}</p>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search stock…"
            className="w-full h-10 rounded-lg border border-border bg-card pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="hidden md:block rounded-2xl border border-border bg-card overflow-x-auto">
          <table className="w-full text-sm min-w-[720px]">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground uppercase tracking-wide">
                <th className="px-4 py-3 font-semibold">Item</th>
                <th className="px-4 py-3 font-semibold">SKU</th>
                <th className="px-4 py-3 font-semibold text-right">On hand</th>
                <th className="px-4 py-3 font-semibold text-right">Reorder at</th>
                <th className="px-4 py-3 font-semibold text-right">Value</th>
                <th className="px-4 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((i) => (
                <tr key={i.sku} className="border-b border-border last:border-0 hover:bg-muted/50">
                  <td className="px-4 py-3 font-medium">{i.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{i.sku}</td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={[
                        "font-medium",
                        i.onHand <= 0 ? "text-destructive" : i.onHand <= i.reorder ? "text-warning" : "",
                      ].join(" ")}
                    >
                      {i.onHand}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-muted-foreground">{i.reorder}</td>
                  <td className="px-4 py-3 text-right font-medium">{i.value.toFixed(2)} SAR</td>
                  <td className="px-4 py-3 text-right">
                    <button className="inline-flex items-center gap-1.5 text-xs font-medium h-8 px-2.5 rounded-md border border-border hover:bg-muted">
                      <PackagePlus className="h-3.5 w-3.5" />
                      Restock
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="md:hidden space-y-3">
          {items.map((i) => (
            <div key={i.sku} className="rounded-2xl border border-border bg-card p-4 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate">{i.name}</p>
                  <p className="text-xs text-muted-foreground">{i.sku}</p>
                </div>
                <button className="inline-flex items-center gap-1.5 text-xs font-medium h-8 px-2.5 rounded-md border border-border hover:bg-muted shrink-0">
                  <PackagePlus className="h-3.5 w-3.5" />
                  Restock
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>
                  <p className="text-muted-foreground">On hand</p>
                  <p className={[
                    "font-semibold",
                    i.onHand <= 0 ? "text-destructive" : i.onHand <= i.reorder ? "text-warning" : "",
                  ].join(" ")}>{i.onHand}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Reorder at</p>
                  <p className="font-semibold">{i.reorder}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Value</p>
                  <p className="font-semibold">{i.value.toFixed(2)} SAR</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
