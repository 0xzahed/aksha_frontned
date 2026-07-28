import { PackagePlus } from "lucide-react";

const lowStock = [
  { name: "Aluminum foil", detail: "-2 in stock · reorder at 5" },
  { name: "Aluminum tray", detail: "-1 in stock · reorder at 5" },
  { name: "Aluminum pan", detail: "0 in stock · reorder at 5" },
  { name: "Pepper", detail: "2 in stock · reorder at 5" },
];

export function LowStockAlerts() {
  return (
    <section>
      <div className="flex items-baseline justify-between mb-3">
        <div>
          <h2 className="text-lg font-semibold">Low-stock alerts</h2>
          <p className="text-sm text-muted-foreground">Reorder soon</p>
        </div>
        <button className="text-sm text-primary font-medium hover:underline">View all</button>
      </div>
      <div className="space-y-2">
        {lowStock.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5"
          >
            <span
              className={[
                "h-1.5 w-1.5 rounded-full",
                item.detail.startsWith("2") ? "bg-warning" : "bg-destructive",
              ].join(" ")}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{item.name}</p>
              <p className="text-xs text-muted-foreground truncate">{item.detail}</p>
            </div>
            <button className="inline-flex items-center gap-1.5 text-xs font-medium h-8 px-2.5 rounded-md border border-border hover:bg-muted">
              <PackagePlus className="h-3.5 w-3.5" />
              Restock
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}