import { Sidebar } from "../../Sidebar";
import { TopBar } from "../../TopBar";
import { FooterBar } from "../../FooterBar";
import { MobileNavProvider } from "../../MobileNav";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <MobileNavProvider>
      <div className="min-h-screen bg-background text-foreground">
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 flex flex-col min-w-0">
            <TopBar />
            <div className="flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8 space-y-6 sm:space-y-8">
              {children}
            </div>
            <FooterBar />
          </main>
        </div>
      </div>
    </MobileNavProvider>
  );
}

export function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="space-y-2">
      {subtitle && (
        <p className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
          {subtitle}
        </p>
      )}
      <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">{title}</h1>
      <div className="border-b border-border pt-4" />
    </div>
  );
}
