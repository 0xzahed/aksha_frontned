import { Receipt, Search, DollarSign, RotateCcw, ClipboardList } from "lucide-react";
import { PageShell, PageHeader } from "../_shell";

const sales = [
  { id: "INV-2026-0142", customer: "Al-Rashid Trading Co.", time: "4:32 PM", total: 314.0, status: "Paid" },
  { id: "INV-2026-0141", customer: "Walk-in customer", time: "3:18 PM", total: 45.5, status: "Paid" },
  { id: "INV-2026-0140", customer: "Cedar Restaurant", time: "1:05 PM", total: 218.75, status: "Paid" },
  { id: "INV-2026-0139", customer: "Walk-in customer", time: "12:40 PM", total: 18.0, status: "Refunded" },
  { id: "INV-2026-0138", customer: "Al-Rashid Trading Co.", time: "11:22 AM", total: 562.0, status: "Paid" },
];

export default function SalesPage() {
  return (
    <PageShell>
      <PageHeader title="Sales" subtitle="Transactions" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Today's sales", value: "1,158.25 SAR", icon: DollarSign },
          { label: "Orders today", value: "5", icon: ClipboardList },
          { label: "Refunds today", value: "1", icon: RotateCcw },
          { label: "Avg. order", value: "231.65 SAR", icon: Receipt },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-4 flex items-start gap-3">
            <span className="h-10 w-10 rounded-full bg-primary-soft text-primary grid place-items-center shrink-0">
              <s.icon className="h-[18px] w-[18px]" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-lg font-semibold mt-1 truncate">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <section className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search by invoice # or customer…"
            className="w-full h-10 rounded-lg border border-border bg-card pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="hidden md:block rounded-2xl border border-border bg-card overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground uppercase tracking-wide">
                <th className="px-4 py-3 font-semibold">Invoice</th>
                <th className="px-4 py-3 font-semibold">Customer</th>
                <th className="px-4 py-3 font-semibold">Time</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((s) => (
                <tr key={s.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                  <td className="px-4 py-3 font-medium">{s.id}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.customer}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.time}</td>
                  <td className="px-4 py-3">
                    <span
                      className={[
                        "inline-flex items-center text-xs font-medium h-6 px-2 rounded-full",
                        s.status === "Paid"
                          ? "bg-primary-soft text-primary"
                          : "bg-warning-soft text-warning",
                      ].join(" ")}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-medium">{s.total.toFixed(2)} SAR</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="md:hidden space-y-3">
          {sales.map((s) => (
            <div key={s.id} className="rounded-2xl border border-border bg-card p-4 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold">{s.id}</p>
                <span className={[
                  "inline-flex items-center text-xs font-medium h-6 px-2 rounded-full",
                  s.status === "Paid" ? "bg-primary-soft text-primary" : "bg-warning-soft text-warning",
                ].join(" ")}>{s.status}</span>
              </div>
              <p className="text-sm text-muted-foreground truncate">{s.customer}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{s.time}</span>
                <span className="font-bold text-sm">{s.total.toFixed(2)} SAR</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
