import { FileText, Plus, Search, Trash2 } from "lucide-react";
import { PageShell, PageHeader } from "../../_shell";

const lineItems = [
  { name: "Aluminum tray 30cm", qty: 10, price: 12.5, total: 125.0 },
  { name: "Cling film 100m", qty: 5, price: 9.0, total: 45.0 },
  { name: "Pepper mill 200g", qty: 8, price: 18.0, total: 144.0 },
];

const subtotal = lineItems.reduce((s, i) => s + i.total, 0);
const vat = subtotal * 0.15;
const total = subtotal + vat;

export default function InvoiceSalePage() {
  return (
    <PageShell>
      <PageHeader title="Invoice sale" subtitle="Bill a customer" />
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 sm:gap-8">
        <section className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
            <h2 className="text-lg font-semibold">Customer</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                placeholder="Search customer by name or phone…"
                className="w-full h-11 rounded-xl border border-border bg-card pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border px-3 py-2.5">
              <span className="h-9 w-9 rounded-full bg-primary-soft text-primary grid place-items-center text-sm font-semibold">
                AR
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">Al-Rashid Trading Co.</p>
                <p className="text-xs text-muted-foreground">
                  +966 50 123 4567 · VAT 300012345600003
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Line items</h2>
              <button className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline">
                <Plus className="h-4 w-4" />
                Add item
              </button>
            </div>
            <div className="space-y-2">
              {lineItems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-3 rounded-xl border border-border px-3 py-2.5"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.qty} × {item.price.toFixed(2)} SAR
                    </p>
                  </div>
                  <span className="text-sm font-semibold w-20 sm:w-24 text-right shrink-0">
                    {item.total.toFixed(2)} SAR
                  </span>
                  <button className="h-7 w-7 rounded-md grid place-items-center text-destructive hover:bg-destructive/10">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Invoice summary
            </h2>
            <div className="space-y-1.5 text-sm">
              <label className="block text-xs text-muted-foreground">
                Invoice #
              </label>
              <input
                defaultValue="INV-2026-0142"
                className="w-full h-10 rounded-lg border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="space-y-1.5 text-sm">
              <label className="block text-xs text-muted-foreground">
                Due date
              </label>
              <input
                type="date"
                className="w-full h-10 rounded-lg border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="space-y-2 pt-2 text-sm">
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
          </div>
          <button className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-95 transition-opacity">
            Save & send invoice
          </button>
        </section>
      </div>
    </PageShell>
  );
}
