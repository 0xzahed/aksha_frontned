import { Search, ShoppingCart, Trash2, Plus, Minus } from "lucide-react";
import { PageShell, PageHeader } from "../../_shell";

const cart = [
  { name: "Aluminum tray 30cm", sku: "ALM-030", qty: 2, price: 12.5 },
  { name: "Pepper mill 200g", sku: "SPC-PM2", qty: 1, price: 18.0 },
  { name: "Cling film 100m", sku: "CLF-100", qty: 3, price: 9.0 },
];

const subtotal = cart.reduce((s, i) => s + i.qty * i.price, 0);
const vat = subtotal * 0.15;
const total = subtotal + vat;

export default function QuickSalePage() {
  return (
    <PageShell>
      <PageHeader title="Quick sale" subtitle="Ring up a customer" />
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6 sm:gap-8">
        <section className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search products by name or SKU…"
              className="w-full h-11 rounded-xl border border-border bg-card pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { name: "Aluminum tray 30cm", price: "12.50" },
              { name: "Aluminum pan 40cm", price: "22.00" },
              { name: "Pepper mill 200g", price: "18.00" },
              { name: "Cling film 100m", price: "9.00" },
              { name: "Aluminum foil 25m", price: "14.00" },
              { name: "Baking paper 10m", price: "7.50" },
            ].map((p) => (
              <button
                key={p.name}
                className="rounded-xl border border-border bg-card p-3 text-left hover:bg-muted transition-colors"
              >
                <p className="text-sm font-medium truncate">{p.name}</p>
                <p className="text-sm text-primary font-semibold mt-1">
                  {p.price} SAR
                </p>
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                Cart
              </h2>
              <span className="text-sm text-muted-foreground">
                {cart.length} items
              </span>
            </div>
            <div className="space-y-2">
              {cart.map((item) => (
                <div
                  key={item.sku}
                  className="flex items-center gap-3 rounded-xl border border-border px-3 py-2.5"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.price.toFixed(2)} SAR · {item.sku}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button className="h-7 w-7 rounded-md border border-border grid place-items-center hover:bg-muted">
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="text-sm font-medium w-5 text-center">
                      {item.qty}
                    </span>
                    <button className="h-7 w-7 rounded-md border border-border grid place-items-center hover:bg-muted">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="text-sm font-semibold w-16 sm:w-20 text-right shrink-0">
                    {(item.qty * item.price).toFixed(2)}
                  </span>
                  <button className="h-7 w-7 rounded-md grid place-items-center text-destructive hover:bg-destructive/10">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">{subtotal.toFixed(2)} SAR</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">VAT (15%)</span>
              <span className="font-medium">{vat.toFixed(2)} SAR</span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between text-base font-semibold">
              <span>Total</span>
              <span>{total.toFixed(2)} SAR</span>
            </div>
          </div>

          <button className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-95 transition-opacity">
            Charge {total.toFixed(2)} SAR
          </button>
        </section>
      </div>
    </PageShell>
  );
}
