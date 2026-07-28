import { ShopShell } from "./shop/_shop-shell";
import { ShopHome } from "./shop/_home";

export default function Page() {
  return (
    <ShopShell>
      <ShopHome />
    </ShopShell>
  );
}
