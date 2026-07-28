import { ShieldCheck, Search, Plus } from "lucide-react";
import { PageShell, PageHeader } from "../_shell";

const claims = [
  { id: "WR-0042", product: "Aluminum pan 40cm", customer: "Cedar Restaurant", date: "26 Jul 2026", status: "Open" },
  { id: "WR-0041", product: "Pepper mill 200g", customer: "Walk-in customer", date: "24 Jul 2026", status: "Approved" },
  { id: "WR-0040", product: "Cling film 100m", customer: "Saffron Kitchen", date: "20 Jul 2026", status: "Rejected" },
  { id: "WR-0039", product: "Baking paper 10m", customer: "Olive Grove Cafe", date: "15 Jul 2026", status: "Resolved" },
];

export default function WarrantyPage() {
  return (
    <PageShell>
      <PageHeader title="Warranty" subtitle="Claims" />
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search warranty claims…"
              className="w-full h-10 rounded-lg border border-border bg-card pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-95">
            <Plus className="h-4 w-4" />
            New claim
          </button>
        </div>
        <div className="hidden md:block rounded-2xl border border-border bg-card overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground uppercase tracking-wide">
                <th className="px-4 py-3 font-semibold">Claim #</th>
                <th className="px-4 py-3 font-semibold">Product</th>
                <th className="px-4 py-3 font-semibold">Customer</th>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {claims.map((c) => (
                <tr key={c.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                  <td className="px-4 py-3 font-medium">{c.id}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.product}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.customer}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.date}</td>
                  <td className="px-4 py-3">
                    <span
                      className={[
                        "inline-flex items-center text-xs font-medium h-6 px-2 rounded-full",
                        c.status === "Open"
                          ? "bg-warning-soft text-warning"
                          : c.status === "Approved" || c.status === "Resolved"
                            ? "bg-primary-soft text-primary"
                            : "bg-destructive/10 text-destructive",
                      ].join(" ")}
                    >
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="md:hidden space-y-3">
          {claims.map((c) => (
            <div key={c.id} className="rounded-2xl border border-border bg-card p-4 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold">{c.id}</p>
                <span className={[
                  "inline-flex items-center text-xs font-medium h-6 px-2 rounded-full",
                  c.status === "Open" ? "bg-warning-soft text-warning" : c.status === "Approved" || c.status === "Resolved" ? "bg-primary-soft text-primary" : "bg-destructive/10 text-destructive",
                ].join(" ")}>{c.status}</span>
              </div>
              <p className="text-sm font-medium truncate">{c.product}</p>
              <p className="text-xs text-muted-foreground truncate">{c.customer} · {c.date}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
