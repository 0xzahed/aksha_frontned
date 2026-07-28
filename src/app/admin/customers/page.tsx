import { Plus, Search, Users, Phone } from "lucide-react";
import { PageShell, PageHeader } from "../_shell";

const customers = [
  { name: "Al-Rashid Trading Co.", contact: "+966 50 123 4567", orders: 42, spent: 18420.5, initials: "AR" },
  { name: "Cedar Restaurant", contact: "+966 55 987 6543", orders: 28, spent: 9870.0, initials: "CR" },
  { name: "Saffron Kitchen", contact: "+966 53 444 2211", orders: 15, spent: 4320.75, initials: "SK" },
  { name: "Olive Grove Cafe", contact: "+966 56 333 8899", orders: 9, spent: 2150.0, initials: "OG" },
  { name: "Walk-in customer", contact: "—", orders: 134, spent: 3240.5, initials: "WI" },
];

export default function CustomersPage() {
  return (
    <PageShell>
      <PageHeader title="Customers" subtitle="Directory" />
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search customers…"
              className="w-full h-10 rounded-lg border border-border bg-card pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-95">
            <Plus className="h-4 w-4" />
            Add customer
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {customers.map((c) => (
            <div key={c.name} className="rounded-2xl border border-border bg-card p-4 flex items-center gap-4">
              <span className="h-12 w-12 rounded-full bg-primary-soft text-primary grid place-items-center text-base font-semibold shrink-0">
                {c.initials}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{c.name}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                  <Phone className="h-3 w-3" />
                  {c.contact}
                </p>
                <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {c.orders} orders
                  </span>
                  <span className="font-medium text-foreground">{c.spent.toFixed(2)} SAR</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
