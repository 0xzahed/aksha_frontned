import {
  DollarSign,
  ClipboardList,
  Box,
  AlertTriangle,
  RotateCcw,
} from "lucide-react";

const stats = [
  { label: "Today's sales", value: "0.00 SAR", meta: "0 orders", icon: DollarSign, tone: "primary" as const },
  { label: "Orders today", value: "0", meta: "\u00A0", icon: ClipboardList, tone: "primary" as const },
  { label: "Stock value", value: "162,400.00 S…", meta: "At cost", icon: Box, tone: "primary" as const },
  { label: "Low stock", value: "4", meta: "Needs attention", icon: AlertTriangle, tone: "warning" as const },
  { label: "Refunds today", value: "0", meta: "None", icon: RotateCcw, tone: "primary" as const },
];

export function StatGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="rounded-2xl border border-border bg-card p-4 flex items-start gap-3"
        >
          <div
            className={[
              "h-10 w-10 rounded-full grid place-items-center shrink-0",
              s.tone === "warning"
                ? "bg-warning-soft text-warning"
                : "bg-primary-soft text-primary",
            ].join(" ")}
          >
            <s.icon className="h-[18px] w-[18px]" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="text-lg font-semibold mt-1 truncate">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.meta}</p>
          </div>
        </div>
      ))}
    </div>
  );
}