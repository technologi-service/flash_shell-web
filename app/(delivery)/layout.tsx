import type { ReactNode } from "react";
import { Header } from "@/components/nav/header";

export default function DeliveryLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header title="FlashShell Delivery" />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">
        {children}
      </main>
    </>
  );
}
