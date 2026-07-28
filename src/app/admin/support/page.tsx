import { LifeBuoy, Plus, Search, MessageCircle, BookOpen, Mail } from "lucide-react";
import { PageShell, PageHeader } from "../_shell";

const tickets = [
  { id: "TKT-0118", subject: "Receipt printer not connecting", status: "Open", date: "27 Jul 2026" },
  { id: "TKT-0117", subject: "VAT rate change question", status: "Resolved", date: "25 Jul 2026" },
  { id: "TKT-0116", subject: "How to bulk import products", status: "Resolved", date: "22 Jul 2026" },
];

export default function SupportPage() {
  return (
    <PageShell>
      <PageHeader title="Support" subtitle="Help center" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: "Documentation", desc: "Guides & how-tos", icon: BookOpen },
          { title: "Contact us", desc: "Email the team", icon: Mail },
          { title: "Live chat", desc: "Talk to an agent", icon: MessageCircle },
        ].map((c) => (
          <button
            key={c.title}
            className="rounded-2xl border border-border bg-card p-4 flex items-center gap-3 text-left hover:bg-muted transition-colors"
          >
            <span className="h-12 w-12 rounded-full bg-primary-soft text-primary grid place-items-center shrink-0">
              <c.icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold">{c.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{c.desc}</p>
            </div>
          </button>
        ))}
      </div>

      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search tickets…"
              className="w-full h-10 rounded-lg border border-border bg-card pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-95">
            <Plus className="h-4 w-4" />
            New ticket
          </button>
        </div>
        <div className="hidden md:block rounded-2xl border border-border bg-card overflow-x-auto">
          <table className="w-full text-sm min-w-[560px]">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground uppercase tracking-wide">
                <th className="px-4 py-3 font-semibold">Ticket #</th>
                <th className="px-4 py-3 font-semibold">Subject</th>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((t) => (
                <tr key={t.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                  <td className="px-4 py-3 font-medium">{t.id}</td>
                  <td className="px-4 py-3 text-muted-foreground">{t.subject}</td>
                  <td className="px-4 py-3 text-muted-foreground">{t.date}</td>
                  <td className="px-4 py-3">
                    <span
                      className={[
                        "inline-flex items-center text-xs font-medium h-6 px-2 rounded-full",
                        t.status === "Open"
                          ? "bg-warning-soft text-warning"
                          : "bg-primary-soft text-primary",
                      ].join(" ")}
                    >
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="md:hidden space-y-3">
          {tickets.map((t) => (
            <div key={t.id} className="rounded-2xl border border-border bg-card p-4 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold">{t.id}</p>
                <span
                  className={[
                    "inline-flex items-center text-xs font-medium h-6 px-2 rounded-full",
                    t.status === "Open"
                      ? "bg-warning-soft text-warning"
                      : "bg-primary-soft text-primary",
                  ].join(" ")}
                >
                  {t.status}
                </span>
              </div>
              <p className="text-sm text-foreground">{t.subject}</p>
              <p className="text-xs text-muted-foreground">{t.date}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
