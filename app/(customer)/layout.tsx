import type { ReactNode } from "react";
import { Header } from "@/components/nav/header";
import { CartProvider } from "./menu/_components/cart-drawer";

const navItems = [
  { label: "Menú", href: "/menu" },
  { label: "Mis Pedidos", href: "/orders" },
];

export default function CustomerLayout({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <Header navItems={navItems} />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
        {children}
      </main>
    </CartProvider>
  );
}
