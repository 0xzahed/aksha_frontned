import { Store, Receipt, Bell, ShieldCheck, Globe, Palette } from "lucide-react";
import { PageShell, PageHeader } from "../_shell";

const sections = [
  { title: "Store profile", desc: "Name, address, logo", icon: Store },
  { title: "Tax & invoicing", desc: "VAT rate, invoice template", icon: Receipt },
  { title: "Notifications", desc: "Email & in-app alerts", icon: Bell },
  { title: "Security", desc: "Password, 2FA, sessions", icon: ShieldCheck },
  { title: "Language & region", desc: "Locale, currency, date format", icon: Globe },
  { title: "Appearance", desc: "Theme, density", icon: Palette },
];

export default function SettingsPage() {
  return (
    <PageShell>
      <PageHeader title="Settings" subtitle="Configuration" />
      <section className="space-y-4">
        <div className="rounded-2xl border border-border bg-card p-4 space-y-4">
          <h2 className="text-lg font-semibold">Store profile</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs text-muted-foreground">Store name</label>
              <input
                defaultValue="Atyaf Tayba Supplies"
                className="w-full h-10 rounded-lg border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs text-muted-foreground">VAT number</label>
              <input
                defaultValue="300012345600003"
                className="w-full h-10 rounded-lg border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <label className="block text-xs text-muted-foreground">Address</label>
              <input
                defaultValue="King Fahd Rd, Riyadh, Saudi Arabia"
                className="w-full h-10 rounded-lg border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs text-muted-foreground">Currency</label>
              <select className="w-full h-10 rounded-lg border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring">
                <option>SAR (ر.س)</option>
                <option>USD ($)</option>
                <option>EUR (€)</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs text-muted-foreground">VAT rate</label>
              <input
                defaultValue="15%"
                className="w-full h-10 rounded-lg border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button className="h-10 px-4 rounded-lg border border-border text-sm font-medium hover:bg-muted">
              Cancel
            </button>
            <button className="h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-95">
              Save changes
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sections.slice(1).map((s) => (
            <button
              key={s.title}
              className="rounded-2xl border border-border bg-card p-4 flex items-center gap-4 text-left hover:bg-muted transition-colors"
            >
              <span className="h-12 w-12 rounded-full bg-primary-soft text-primary grid place-items-center shrink-0">
                <s.icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold">{s.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{s.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
