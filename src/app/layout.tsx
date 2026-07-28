import type { Metadata } from "next";
import "../../styles.css";
import { CartProvider } from "./shop/cart-context";

export const metadata: Metadata = {
  title: "ShopStock",
  description: "ShopStock dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
