import { Receipt, ShoppingCart } from "lucide-react";

export function RecentSales() {
  return (
    <section>
      <div className="flex items-baseline justify-between mb-3">
        <div>
          <h2 className="text-lg font-semibold">Recent sales</h2>
          <p className="text-sm text-muted-foreground">Latest transactions today</p>
        </div>
        <button className="text-sm text-primary font-medium hover:underline">View all</button>
      </div>
      <div
        className="rounded-2xl border border-dashed border-border min-h-[380px] flex flex-col items-center justify-center text-center px-6"
        style={{
          backgroundImage:
            "radial-gradient(circle, oklch(0.92 0.01 250) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      >
        <div className="h-14 w-14 rounded-full bg-primary-soft text-primary grid place-items-center mb-4">
          <Receipt className="h-6 w-6" />
        </div>
        <p className="font-semibold">No sales yet today</p>
        <p className="text-sm text-muted-foreground mt-1">
          Open the sell screen to ring up your first sale.
        </p>
        <button className="mt-5 inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-95">
          <ShoppingCart className="h-4 w-4" />
          New sale
        </button>
      </div>
    </section>
  );
}