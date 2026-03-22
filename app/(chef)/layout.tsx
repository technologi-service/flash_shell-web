import type { ReactNode } from "react";
import { Header } from "@/components/nav/header";

export default function ChefLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-950">
      <Header title="FlashShell KDS" />
      <main className="mx-auto w-full max-w-7xl px-4 py-6">{children}</main>
    </div>
  );
}
