import type { Metadata } from "next";
import { getReadyOrders } from "@/lib/api/logistics";
import { ReadyOrdersList } from "./_components/ready-orders-list";

export const metadata: Metadata = {
  title: "Delivery - FlashShell",
};

export default async function DeliveryPage() {
  const initialOrders = await getReadyOrders();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        Entregas
      </h1>
      <ReadyOrdersList initialOrders={initialOrders} />
    </div>
  );
}
