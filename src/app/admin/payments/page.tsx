import { CreditCard, Search, DollarSign, Banknote, Wallet } from "lucide-react";
import { PageShell, PageHeader } from "../_shell";

const payments = [
  { id: "PAY-0091", invoice: "INV-2026-0142", method: "Card", time: "4:33 PM", amount: 314.0 },
  { id: "PAY-0090", invoice: "INV-2026-0141", method: "Cash", time: "3:19 PM", amount: 45.5 },
  { id: "PAY-0089", invoice: "INV-2026-0140", method: "Transfer", time: "1:06 PM", amount: 218.75 },
  { id: "PAY-0088", invoice: "INV-2026-0138", method: "Card", time: "11:23 AM", amount: 562.0 },
];

export default function PaymentsPage() {
  return (
    <PageShell>
      <PageHeader title="Payments" subtitle="Transactions" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total collected", value: "1,140.25 SAR", icon: DollarSign },
          { label: "Card", value: "876.00 SAR", icon: CreditCard },
          { label: "Cash", value: "45.50 SAR", icon: Banknote },
          { label: "Transfer", value: "218.75 SAR", icon: Wallet },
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
            placeholder="Search payments…"
            className="w-full h-10 rounded-lg border border-border bg-card pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="hidden md:block rounded-2xl border border-border bg-card overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground uppercase tracking-wide">
                <th className="px-4 py-3 font-semibold">Payment #</th>
                <th className="px-4 py-3 font-semibold">Invoice</th>
                <th className="px-4 py-3 font-semibold">Method</th>
                <th className="px-4 py-3 font-semibold">Time</th>
                <th className="px-4 py-3 font-semibold text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                  <td className="px-4 py-3 font-medium">{p.id}</td>
                  <td className="px-4 py-3 text-muted-foreground">{p.invoice}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center text-xs font-medium h-6 px-2 rounded-full bg-primary-soft text-primary">
                      {p.method}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{p.time}</td>
                  <td className="px-4 py-3 text-right font-medium">{p.amount.toFixed(2)} SAR</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="md:hidden space-y-3">
          {payments.map((p) => (
            <div key={p.id} className="rounded-2xl border border-border bg-card p-4 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold">{p.id}</p>
                <span className="inline-flex items-center text-xs font-medium h-6 px-2 rounded-full bg-primary-soft text-primary">{p.method}</span>
              </div>
              <p className="text-sm text-muted-foreground truncate">Invoice: {p.invoice}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{p.time}</span>
                <span className="font-bold text-sm">{p.amount.toFixed(2)} SAR</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
