import { Plus, Search, UserCog, Mail } from "lucide-react";
import { PageShell, PageHeader } from "../_shell";

const staff = [
  { name: "Md. Rahman", role: "Owner", email: "md@atyaf.com", sales: 0, initials: "MR" },
  { name: "Ahmed Khalid", role: "Cashier", email: "ahmed@atyaf.com", sales: 42, initials: "AK" },
  { name: "Sara Ali", role: "Manager", email: "sara@atyaf.com", sales: 18, initials: "SA" },
  { name: "Yusuf Omar", role: "Cashier", email: "yusuf@atyaf.com", sales: 31, initials: "YO" },
];

export default function StaffPage() {
  return (
    <PageShell>
      <PageHeader title="Staff" subtitle="Team" />
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Search staff…"
              className="w-full h-10 rounded-lg border border-border bg-card pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-95">
            <Plus className="h-4 w-4" />
            Add staff
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {staff.map((s) => (
            <div key={s.name} className="rounded-2xl border border-border bg-card p-4 flex items-center gap-4">
              <span className="h-12 w-12 rounded-full bg-primary-soft text-primary grid place-items-center text-base font-semibold shrink-0">
                {s.initials}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{s.name}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                  <Mail className="h-3 w-3" />
                  {s.email}
                </p>
                <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1 text-primary font-medium">
                    <UserCog className="h-3 w-3" />
                    {s.role}
                  </span>
                  {s.sales > 0 && <span>{s.sales} sales</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
