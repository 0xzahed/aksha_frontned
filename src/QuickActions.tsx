import { Plus, Printer, PackagePlus, ShoppingCart } from "lucide-react";

function QuickAction({
  icon: Icon,
  title,
  subtitle,
  primary,
}: {
  icon: typeof ShoppingCart;
  title: string;
  subtitle: string;
  primary?: boolean;
}) {
  return (
    <button
      className={[
        "flex items-center gap-3 rounded-xl px-3 py-3 text-left border transition-colors",
        primary
          ? "bg-primary text-primary-foreground border-primary"
          : "bg-card border-border hover:bg-muted",
      ].join(" ")}
    >
      <span
        className={[
          "h-9 w-9 rounded-lg grid place-items-center shrink-0",
          primary ? "bg-white/15" : "bg-primary-soft text-primary",
        ].join(" ")}
      >
        <Icon className="h-4 w-4" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold">{title}</span>
        <span
          className={[
            "block text-xs",
            primary ? "text-primary-foreground/80" : "text-muted-foreground",
          ].join(" ")}
        >
          {subtitle}
        </span>
      </span>
    </button>
  );
}

export function QuickActions() {
  return (
    <section>
      <div className="mb-3">
        <h2 className="text-lg font-semibold">Quick actions</h2>
        <p className="text-sm text-muted-foreground">Jump back in</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <QuickAction icon={ShoppingCart} title="New sale" subtitle="Ring up a customer" primary />
        <QuickAction icon={Plus} title="Add product" subtitle="New catalog item" />
        <QuickAction icon={PackagePlus} title="Receive stock" subtitle="Log a delivery" />
        <QuickAction icon={Printer} title="Print labels" subtitle="Barcode labels" />
      </div>
    </section>
  );
}