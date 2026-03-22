import type { Metadata } from "next";
import { getActiveOrders } from "@/lib/api/control";
import { ActiveOrdersTable } from "./_components/active-orders-table";
import { CashflowReport } from "./_components/cashflow-report";

export const metadata: Metadata = {
  title: "Dashboard - FlashShell Admin",
};

export default async function DashboardPage() {
  const initialOrders = await getActiveOrders();

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        Dashboard
      </h1>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Órdenes activas
        </h2>
        <ActiveOrdersTable initialOrders={initialOrders} />
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Reporte de ingresos
        </h2>
        <CashflowReport />
      </section>
    </div>
  );
}
