import type { Metadata } from "next";
import { OrderTracker } from "./_components/order-tracker";

export const metadata: Metadata = {
  title: "Detalle del pedido - FlashShell",
};

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        Pedido #{orderId.slice(0, 8)}
      </h1>
      <OrderTracker orderId={orderId} />
    </div>
  );
}
