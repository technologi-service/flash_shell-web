import type { Metadata } from "next";
import Link from "next/link";
import { getOrders } from "@/lib/api/consumer";
import { Card } from "@/components/ui/card";
import { OrderStatusBadge } from "@/components/order-status-badge";
import { formatPrice, formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Mis Pedidos - FlashShell",
};

export default async function OrdersPage() {
  const orders = await getOrders();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        Mis Pedidos
      </h1>

      {orders.length === 0 ? (
        <Card className="text-center">
          <p className="text-zinc-500 dark:text-zinc-400">
            Aún no tienes pedidos.
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <Link key={order.id} href={`/orders/${order.id}`}>
              <Card className="transition-colors hover:border-orange-300 dark:hover:border-orange-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-zinc-900 dark:text-zinc-50">
                      Pedido #{order.id.slice(0, 8)}
                    </p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {formatDate(order.createdAt)} &middot;{" "}
                      {order.items.length} ítems
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-orange-600">
                      {formatPrice(order.total)}
                    </span>
                    <OrderStatusBadge status={order.status} />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
