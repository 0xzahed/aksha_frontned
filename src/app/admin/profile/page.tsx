import {
  MapPin,
  Mail,
  Phone,
  Calendar,
  Edit3,
  Camera,
  Shield,
  Bell,
  Globe,
  Moon,
  Sun,
  KeyRound,
  Smartphone,
  Monitor,
  Tablet,
  LogOut,
  CheckCircle2,
  Clock,
  ShoppingBag,
  DollarSign,
  Package,
  Star,
  Award,
  Zap,
  Heart,
  Eye,
  Lock,
} from "lucide-react";
import { PageShell, PageHeader } from "../_shell";

const stats = [
  { label: "Total orders", value: "248", icon: ShoppingBag, tone: "primary" as const },
  { label: "Total spent", value: "42,350 SAR", icon: DollarSign, tone: "primary" as const },
  { label: "Products listed", value: "186", icon: Package, tone: "primary" as const },
  { label: "Rating", value: "4.9", icon: Star, tone: "warning" as const },
];

const activity = [
  { icon: ShoppingBag, text: "Processed invoice INV-2026-0142", time: "2 hours ago", tone: "primary" as const },
  { icon: Package, text: "Restocked Aluminum tray 30cm (+20 units)", time: "5 hours ago", tone: "primary" as const },
  { icon: Shield, text: "Enabled two-factor authentication", time: "Yesterday", tone: "warning" as const },
  { icon: Edit3, text: "Updated store profile information", time: "2 days ago", tone: "primary" as const },
  { icon: DollarSign, text: "Recorded payment PAY-0088 (562.00 SAR)", time: "3 days ago", tone: "primary" as const },
  { icon: Award, text: "Reached 250 orders milestone", time: "Last week", tone: "warning" as const },
];

const sessions = [
  { device: "Desktop", icon: Monitor, location: "Dhaka, Bangladesh", current: true, last: "Active now" },
  { device: "iPhone 15", icon: Smartphone, location: "Dhaka, Bangladesh", current: false, last: "2 hours ago" },
  { device: "iPad Air", icon: Tablet, location: "Dhaka, Bangladesh", current: false, last: "Yesterday" },
];

const badges = [
  { icon: Zap, label: "Power seller", desc: "100+ orders in a month" },
  { icon: Star, label: "Top rated", desc: "4.9 average rating" },
  { icon: Heart, label: "Customer favorite", desc: "50+ repeat customers" },
  { icon: Award, label: "Milestone", desc: "250 orders completed" },
];

export default function ProfilePage() {
  return (
    <PageShell>
      <PageHeader title="My profile" subtitle="Account" />

      {/* Profile header card */}
      <section className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-primary to-primary/70" />
        <div className="px-4 sm:px-6 pb-6 -mt-12">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div className="flex items-end gap-3 sm:gap-4">
              <div className="relative shrink-0">
                <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-primary text-primary-foreground grid place-items-center text-2xl sm:text-3xl font-bold border-4 border-card">
                  AZ
                </div>
                <button className="absolute bottom-1 right-1 h-7 w-7 rounded-full bg-foreground text-background grid place-items-center hover:opacity-90">
                  <Camera className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="pb-1 min-w-0">
                <h2 className="text-xl font-semibold truncate">Abu Zahed</h2>
                <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-0.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">Dhaka, Bangladesh</span>
                </p>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-xs font-medium h-6 px-2 rounded-full bg-primary-soft text-primary">
                    <Shield className="h-3 w-3" />
                    Owner
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium h-6 px-2 rounded-full bg-warning-soft text-warning">
                    <CheckCircle2 className="h-3 w-3" />
                    Verified
                  </span>
                </div>
              </div>
            </div>
            <button className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-95">
              <Edit3 className="h-4 w-4" />
              Edit profile
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-4 flex items-start gap-3">
            <span
              className={[
                "h-10 w-10 rounded-full grid place-items-center shrink-0",
                s.tone === "warning"
                  ? "bg-warning-soft text-warning"
                  : "bg-primary-soft text-primary",
              ].join(" ")}
            >
              <s.icon className="h-[18px] w-[18px]" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-lg font-semibold mt-1 truncate">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 sm:gap-8">
        {/* Left column */}
        <div className="space-y-6 sm:space-y-8">
          {/* Personal info */}
          <section className="rounded-2xl border border-border bg-card p-4 space-y-4">
            <h2 className="text-lg font-semibold">Personal information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs text-muted-foreground">Full name</label>
                <input
                  defaultValue="Abu Zahed"
                  className="w-full h-10 rounded-lg border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs text-muted-foreground">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    defaultValue="abu.zahed@shopstock.app"
                    className="w-full h-10 rounded-lg border border-border bg-card pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs text-muted-foreground">Phone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    defaultValue="+880 1700 000000"
                    className="w-full h-10 rounded-lg border border-border bg-card pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs text-muted-foreground">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    defaultValue="Dhaka, Bangladesh"
                    className="w-full h-10 rounded-lg border border-border bg-card pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
              <div className="space-y-1.5 md:col-span-2">
                <label className="block text-xs text-muted-foreground">Bio</label>
                <textarea
                  defaultValue="Store owner at ShopStock. Managing inventory, sales, and customer relationships from Dhaka. Passionate about building efficient retail workflows."
                  rows={3}
                  className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring resize-none"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-1">
              <button className="h-10 px-4 rounded-lg border border-border text-sm font-medium hover:bg-muted">
                Cancel
              </button>
              <button className="h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-95">
                Save changes
              </button>
            </div>
          </section>

          {/* Activity timeline */}
          <section className="rounded-2xl border border-border bg-card p-4 space-y-4">
            <div className="flex items-baseline justify-between">
              <h2 className="text-lg font-semibold">Recent activity</h2>
              <button className="text-sm text-primary font-medium hover:underline">View all</button>
            </div>
            <div className="space-y-1">
              {activity.map((a, i) => (
                <div key={i} className="flex items-start gap-3 py-2.5">
                  <span
                    className={[
                      "h-8 w-8 rounded-full grid place-items-center shrink-0",
                      a.tone === "warning"
                        ? "bg-warning-soft text-warning"
                        : "bg-primary-soft text-primary",
                    ].join(" ")}
                  >
                    <a.icon className="h-4 w-4" />
                  </span>
                  <div className="flex-1 min-w-0 pt-1">
                    <p className="text-sm">{a.text}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                      <Clock className="h-3 w-3" />
                      {a.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Security */}
          <section className="rounded-2xl border border-border bg-card p-4 space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Security
            </h2>
            <div className="space-y-2">
              <div className="flex items-center gap-3 rounded-xl border border-border px-3 py-3">
                <span className="h-9 w-9 rounded-lg bg-primary-soft text-primary grid place-items-center shrink-0">
                  <KeyRound className="h-4 w-4" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">Password</p>
                  <p className="text-xs text-muted-foreground">Last changed 2 weeks ago</p>
                </div>
                <button className="text-sm text-primary font-medium hover:underline">Change</button>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border px-3 py-3">
                <span className="h-9 w-9 rounded-lg bg-primary-soft text-primary grid place-items-center shrink-0">
                  <Smartphone className="h-4 w-4" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">Two-factor authentication</p>
                  <p className="text-xs text-muted-foreground">Enabled via authenticator app</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  On
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-border px-3 py-3">
                <span className="h-9 w-9 rounded-lg bg-primary-soft text-primary grid place-items-center shrink-0">
                  <Eye className="h-4 w-4" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">Login activity</p>
                  <p className="text-xs text-muted-foreground">Review recent sign-ins</p>
                </div>
                <button className="text-sm text-primary font-medium hover:underline">View</button>
              </div>
            </div>
          </section>
        </div>

        {/* Right column */}
        <div className="space-y-6 sm:space-y-8">
          {/* Badges / Achievements */}
          <section className="rounded-2xl border border-border bg-card p-4 space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Award className="h-5 w-5" />
              Achievements
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {badges.map((b) => (
                <div key={b.label} className="rounded-xl border border-border p-3 text-center">
                  <span className="h-10 w-10 rounded-full bg-primary-soft text-primary grid place-items-center mx-auto mb-2">
                    <b.icon className="h-5 w-5" />
                  </span>
                  <p className="text-sm font-semibold">{b.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{b.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Preferences */}
          <section className="rounded-2xl border border-border bg-card p-4 space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Preferences
            </h2>
            <div className="space-y-3">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="flex items-center gap-2.5 text-sm">
                  <Bell className="h-4 w-4 text-muted-foreground" />
                  Email notifications
                </span>
                <span className="relative inline-flex h-5 w-9 rounded-full bg-primary">
                  <span className="absolute top-0.5 right-0.5 h-4 w-4 rounded-full bg-white" />
                </span>
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="flex items-center gap-2.5 text-sm">
                  <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                  Order alerts
                </span>
                <span className="relative inline-flex h-5 w-9 rounded-full bg-primary">
                  <span className="absolute top-0.5 right-0.5 h-4 w-4 rounded-full bg-white" />
                </span>
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="flex items-center gap-2.5 text-sm">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  Low-stock warnings
                </span>
                <span className="relative inline-flex h-5 w-9 rounded-full bg-primary">
                  <span className="absolute top-0.5 right-0.5 h-4 w-4 rounded-full bg-white" />
                </span>
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="flex items-center gap-2.5 text-sm">
                  <Shield className="h-4 w-4 text-muted-foreground" />
                  Security alerts
                </span>
                <span className="relative inline-flex h-5 w-9 rounded-full bg-muted">
                  <span className="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white" />
                </span>
              </label>
            </div>
            <div className="border-t border-border pt-4 space-y-3">
              <div className="space-y-1.5">
                <label className="block text-xs text-muted-foreground flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5" />
                  Language
                </label>
                <select className="w-full h-10 rounded-lg border border-border bg-card px-3 text-sm outline-none focus:ring-2 focus:ring-ring">
                  <option>English</option>
                  <option>বাংলা (Bangla)</option>
                  <option>العربية (Arabic)</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs text-muted-foreground flex items-center gap-1.5">
                  <Sun className="h-3.5 w-3.5" />
                  Theme
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button className="h-10 rounded-lg border-2 border-primary bg-card text-sm font-medium flex items-center justify-center gap-1.5">
                    <Sun className="h-4 w-4" />
                    Light
                  </button>
                  <button className="h-10 rounded-lg border border-border bg-card text-sm font-medium flex items-center justify-center gap-1.5 hover:bg-muted">
                    <Moon className="h-4 w-4" />
                    Dark
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Active sessions */}
          <section className="rounded-2xl border border-border bg-card p-4 space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Monitor className="h-5 w-5" />
              Active sessions
            </h2>
            <div className="space-y-2">
              {sessions.map((s) => (
                <div key={s.device} className="flex items-center gap-3 rounded-xl border border-border px-3 py-2.5">
                  <span className="h-9 w-9 rounded-lg bg-primary-soft text-primary grid place-items-center shrink-0">
                    <s.icon className="h-4 w-4" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium flex items-center gap-1.5">
                      {s.device}
                      {s.current && (
                        <span className="inline-flex items-center text-[10px] font-semibold h-4 px-1.5 rounded-full bg-primary text-primary-foreground">
                          THIS DEVICE
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                      <MapPin className="h-3 w-3" />
                      {s.location} · {s.last}
                    </p>
                  </div>
                  {!s.current && (
                    <button className="text-xs text-destructive font-medium hover:underline">
                      Revoke
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button className="w-full h-10 rounded-lg border border-destructive/30 text-destructive text-sm font-medium hover:bg-destructive/10 flex items-center justify-center gap-2">
              <LogOut className="h-4 w-4" />
              Sign out all other sessions
            </button>
          </section>

          {/* Member since card */}
          <section className="rounded-2xl border border-border bg-gradient-to-br from-primary-soft to-card p-4 space-y-2">
            <div className="flex items-center gap-2 text-primary">
              <Calendar className="h-5 w-5" />
              <h2 className="text-sm font-semibold uppercase tracking-wide">Member since</h2>
            </div>
            <p className="text-2xl font-bold text-foreground">January 2024</p>
            <p className="text-sm text-muted-foreground">
              You've been with ShopStock for 2 years and 6 months.
            </p>
          </section>
        </div>
      </div>
    </PageShell>
  );
}
