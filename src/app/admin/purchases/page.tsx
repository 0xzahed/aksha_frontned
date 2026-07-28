import { Plus, Search, ClipboardList, Truck } from "lucide-react";
import { PageShell, PageHeader } from "../_shell";

const orders = [
  { id: "PO-2026-0058", supplier: "Aluminum World Ltd.", date: "27 Jul 2026", items: 12, total: 1840.0, status: "Received" },
  { id: "PO-2026-0057", supplier: "Spice Traders Co.", date: "25 Jul 2026", items: 8, total: 920.5, status: "In transit" },
  { id: "PO-2026-0056", supplier: "Packaging Plus", date: "22 Jul 2026", items: 5, total: 340.0, status: "Pending" },
  { id: "PO-2026-0055", supplier: "Aluminum World Ltd.", date: "18 Jul 2026", items: 20, total: 3200.0, status: "Received" },
];

export default function PurchasesPage() {
  return (
    <PageShell>
      <PageHeader title="Purchases" subtitle="Purchase orders" />
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search purchase orders…"
              className="w-full h-10 rounded-lg border border-border bg-card pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-95">
            <Plus className="h-4 w-4" />
            New purchase order
          </button>
        </div>
        <div className="hidden md:block rounded-2xl border border-border bg-card overflow-x-auto">
          <table className="w-full text-sm min-w-[720px]">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground uppercase tracking-wide">
                <th className="px-4 py-3 font-semibold">Order #</th>
                <th className="px-4 py-3 font-semibold">Supplier</th>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold text-right">Items</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                  <td className="px-4 py-3 font-medium">{o.id}</td>
                  <td className="px-4 py-3 text-muted-foreground">{o.supplier}</td>
                  <td className="px-4 py-3 text-muted-foreground">{o.date}</td>
                  <td className="px-4 py-3 text-right text-muted-foreground">{o.items}</td>
                  <td className="px-4 py-3">
                    <span
                      className={[
                        "inline-flex items-center text-xs font-medium h-6 px-2 rounded-full",
                        o.status === "Received"
                          ? "bg-primary-soft text-primary"
                          : o.status === "In transit"
                            ? "bg-warning-soft text-warning"
                            : "bg-muted text-muted-foreground",
                      ].join(" ")}
                    >
                      {o.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-medium">{o.total.toFixed(2)} SAR</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="md:hidden space-y-3">
          {orders.map((o) => (
            <div key={o.id} className="rounded-2xl border border-border bg-card p-4 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold">{o.id}</p>
                <span className={[
                  "inline-flex items-center text-xs font-medium h-6 px-2 rounded-full",
                  o.status === "Received" ? "bg-primary-soft text-primary" : o.status === "In transit" ? "bg-warning-soft text-warning" : "bg-muted text-muted-foreground",
                ].join(" ")}>{o.status}</span>
              </div>
              <p className="text-sm text-muted-foreground truncate">{o.supplier}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{o.date} · {o.items} items</span>
                <span className="font-bold text-sm">{o.total.toFixed(2)} SAR</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
