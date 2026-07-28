import { CartProvider } from "./cart-context";
import { StoreHeader, StoreFooter } from "./_store";
import { ShopBottomNav } from "./_bottom-nav";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <StoreHeader />
        <div className="flex-1 pb-16 md:pb-0">{children}</div>
        <StoreFooter />
      </div>
      <ShopBottomNav />
    </CartProvider>
  );
}
