import type { Metadata } from "next";
import { getMenu } from "@/lib/api/consumer";
import { MenuGrid } from "./_components/menu-grid";
import { CartDrawer } from "./_components/cart-drawer";

export const metadata: Metadata = {
  title: "Menú - FlashShell",
};

export default async function MenuPage() {
  const items = await getMenu();

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Menú
        </h1>
        <CartDrawer />
      </div>
      <MenuGrid items={items} />
    </div>
  );
}
