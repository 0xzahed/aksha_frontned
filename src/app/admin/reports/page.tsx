import { BarChart3, TrendingUp, TrendingDown, DollarSign, Package, Users } from "lucide-react";
import { PageShell, PageHeader } from "../_shell";

const reports = [
  { title: "Sales summary", desc: "Daily, weekly, monthly sales", icon: DollarSign },
  { title: "Top products", desc: "Best sellers by revenue & units", icon: Package },
  { title: "Customer insights", desc: "Repeat rate & lifetime value", icon: Users },
  { title: "Stock movement", desc: "Ins & outs by SKU", icon: BarChart3 },
];

const weekly = [
  { day: "Mon", value: 62 },
  { day: "Tue", value: 48 },
  { day: "Wed", value: 75 },
  { day: "Thu", value: 90 },
  { day: "Fri", value: 55 },
  { day: "Sat", value: 100 },
  { day: "Sun", value: 38 },
];

export default function ReportsPage() {
  return (
    <PageShell>
      <PageHeader title="Reports" subtitle="Analytics" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Week sales", value: "8,420.50 SAR", trend: "up", icon: DollarSign },
          { label: "Units sold", value: "312", trend: "up", icon: Package },
          { label: "New customers", value: "14", trend: "down", icon: Users },
          { label: "Margin", value: "28.4%", trend: "up", icon: BarChart3 },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-4 flex items-start gap-3">
            <span className="h-10 w-10 rounded-full bg-primary-soft text-primary grid place-items-center shrink-0">
              <s.icon className="h-[18px] w-[18px]" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-lg font-semibold mt-1 truncate">{s.value}</p>
              <p className="text-xs mt-0.5 flex items-center gap-1">
                {s.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 text-primary" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-destructive" />
                )}
                <span className={s.trend === "up" ? "text-primary" : "text-destructive"}>
                  vs last week
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>

      <section className="rounded-2xl border border-border bg-card p-4 space-y-4">
        <h2 className="text-lg font-semibold">Sales this week</h2>
        <div className="flex items-end gap-3 h-48">
          {weekly.map((w) => (
            <div key={w.day} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex items-end h-full">
                <div
                  className="w-full rounded-t-lg bg-primary transition-all"
                  style={{ height: `${w.value}%` }}
                />
              </div>
              <span className="text-xs text-muted-foreground">{w.day}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map((r) => (
          <button
            key={r.title}
            className="rounded-2xl border border-border bg-card p-4 flex items-center gap-4 text-left hover:bg-muted transition-colors"
          >
            <span className="h-12 w-12 rounded-full bg-primary-soft text-primary grid place-items-center shrink-0">
              <r.icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold">{r.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{r.desc}</p>
            </div>
          </button>
        ))}
      </section>
    </PageShell>
  );
}
