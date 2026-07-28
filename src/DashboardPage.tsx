import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { Greeting } from "./Greeting";
import { StatGrid } from "./StatGrid";
import { RecentSales } from "./RecentSales";
import { LowStockAlerts } from "./LowStockAlerts";
import { QuickActions } from "./QuickActions";
import { FooterBar } from "./FooterBar";
import { MobileNavProvider } from "./MobileNav";

export function DashboardPage() {
  return (
    <MobileNavProvider>
      <div className="min-h-screen bg-background text-foreground">
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 flex flex-col min-w-0">
            <TopBar />
            <div className="flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8 space-y-6 sm:space-y-8">
              <Greeting />
              <StatGrid />
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 sm:gap-8">
                <RecentSales />
                <div className="space-y-6 sm:space-y-8">
                  <LowStockAlerts />
                  <QuickActions />
                </div>
              </div>
            </div>
            <FooterBar />
          </main>
        </div>
      </div>
    </MobileNavProvider>
  );
}