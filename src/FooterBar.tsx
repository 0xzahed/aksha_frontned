export function FooterBar() {
  return (
    <div className="h-12 border-t border-border flex items-center justify-between px-4 sm:px-6 text-xs text-muted-foreground gap-3">
      <span className="truncate">Mon 27 Jul 2026 · 4:47 PM</span>
      <div className="flex items-center gap-4 shrink-0">
        <span className="font-medium text-foreground">ShopStock</span>
        <span>0.1.3</span>
      </div>
    </div>
  );
}
