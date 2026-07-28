"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Gem, Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("admin@shopstock.app");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mock login - just redirect after a brief delay
    setTimeout(() => {
      router.push("/admin/dashboard");
    }, 600);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left: brand panel (desktop only) */}
      <div className="hidden lg:flex relative bg-primary text-primary-foreground overflow-hidden">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary-foreground/10" />
        <div className="absolute -left-16 -bottom-16 h-64 w-64 rounded-full bg-primary-foreground/10" />
        <div className="relative flex flex-col justify-between p-12 w-full">
          <div className="flex items-center gap-3">
            <span className="h-11 w-11 rounded-xl bg-primary-foreground/15 grid place-items-center ring-1 ring-ring">
              <Gem className="h-6 w-6" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-bold">ShopStock</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-primary-foreground/70 font-semibold">
                Admin Panel
              </span>
            </div>
          </div>
          <div className="space-y-6 max-w-md">
            <h1 className="text-4xl font-bold leading-tight tracking-tight">
              Run your store with confidence.
            </h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              Manage inventory, sales, customers, and reports — all from one
              powerful dashboard built for modern retail.
            </p>
            <div className="flex items-center gap-6 pt-2">
              {[
                { label: "50,000+", sub: "Orders" },
                { label: "1,200+", sub: "Products" },
                { label: "4.9★", sub: "Rating" },
              ].map((s) => (
                <div key={s.sub}>
                  <p className="text-2xl font-bold">{s.label}</p>
                  <p className="text-xs uppercase tracking-wider text-primary-foreground/70">
                    {s.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-primary-foreground/60">
            © 2026 ShopStock · Atyaf Tayba Supplies
          </p>
        </div>
      </div>

      {/* Right: login form */}
      <div className="flex items-center justify-center px-4 sm:px-8 py-12 bg-background">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile brand */}
          <div className="lg:hidden flex items-center gap-3 justify-center">
            <span className="h-11 w-11 rounded-xl bg-primary text-primary-foreground grid place-items-center">
              <Gem className="h-6 w-6" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-xl font-bold text-primary">ShopStock</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-semibold">
                Admin Panel
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Welcome back
            </h2>
            <p className="text-sm text-muted-foreground">
              Sign in to your admin account to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-muted-foreground">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@store.com"
                  className="w-full h-11 rounded-lg border border-border bg-card pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-medium text-muted-foreground">
                  Password
                </label>
                <button
                  type="button"
                  className="text-xs text-primary font-medium hover:underline"
                >
                  Forgot?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full h-11 rounded-lg border border-border bg-card pl-10 pr-10 text-sm outline-none focus:ring-2 focus:ring-ring"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
              <input type="checkbox" className="h-4 w-4 rounded border-border accent-primary" />
              Remember me for 30 days
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-lg bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center justify-center gap-2 hover:opacity-95 transition-opacity disabled:opacity-60"
            >
              {loading ? (
                "Signing in…"
              ) : (
                <>
                  Sign in
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <div className="rounded-xl border border-border bg-muted/40 p-4 flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div className="text-xs text-muted-foreground leading-relaxed">
              <p className="font-semibold text-foreground mb-0.5">Demo login</p>
              This is a mock login. Any email and password will take you to the
              admin dashboard. No real authentication is performed.
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground">
            Not an admin?{" "}
            <a href="/shop" className="text-primary font-medium hover:underline">
              Go to store
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
