import type { ReactNode } from "react";
import { Header } from "@/components/nav/header";

const navItems = [{ label: "Dashboard", href: "/dashboard" }];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header navItems={navItems} title="FlashShell Admin" />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
        {children}
      </main>
    </>
  );
}
