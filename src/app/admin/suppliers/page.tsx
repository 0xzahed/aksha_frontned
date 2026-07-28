import { Plus, Search, Truck, Phone, Package } from "lucide-react";
import { PageShell, PageHeader } from "../_shell";

const suppliers = [
  { name: "Aluminum World Ltd.", contact: "+966 11 234 5678", items: 24, lead: "3 days", initials: "AW" },
  { name: "Spice Traders Co.", contact: "+966 12 998 1122", items: 18, lead: "5 days", initials: "ST" },
  { name: "Packaging Plus", contact: "+966 13 555 7788", items: 12, lead: "2 days", initials: "PP" },
  { name: "Kitchen Supply Hub", contact: "+966 14 222 3344", items: 31, lead: "7 days", initials: "KH" },
];

export default function SuppliersPage() {
  return (
    <PageShell>
      <PageHeader title="Suppliers" subtitle="Vendors" />
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search suppliers…"
              className="w-full h-10 rounded-lg border border-border bg-card pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-95">
            <Plus className="h-4 w-4" />
            Add supplier
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {suppliers.map((s) => (
            <div key={s.name} className="rounded-2xl border border-border bg-card p-4 flex items-center gap-4">
              <span className="h-12 w-12 rounded-full bg-primary-soft text-primary grid place-items-center shrink-0">
                <Truck className="h-5 w-5" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{s.name}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                  <Phone className="h-3 w-3" />
                  {s.contact}
                </p>
                <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Package className="h-3 w-3" />
                    {s.items} items
                  </span>
                  <span>Lead time: {s.lead}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
