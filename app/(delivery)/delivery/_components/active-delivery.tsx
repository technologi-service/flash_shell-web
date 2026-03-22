"use client";

import { Card } from "@/components/ui/card";
import { OrderStatusBadge } from "@/components/order-status-badge";
import { DeliveryActions } from "./delivery-actions";
import type { Order } from "@/lib/types";

export function ActiveDelivery({
  order,
  onDeliver,
}: {
  order: Order;
  onDeliver: () => void;
}) {
  return (
    <Card className="border-orange-500 dark:border-orange-700">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
          Entrega activa
        </h2>
        <OrderStatusBadge status={order.status} />
      </div>

      <div className="mb-4 space-y-1 text-sm">
        <p className="font-mono text-zinc-600 dark:text-zinc-400">
          #{order.id.slice(0, 8)}
        </p>
        <p className="font-medium text-zinc-900 dark:text-zinc-50">
          {order.deliveryAddress}
        </p>
        <p className="text-zinc-500">
          {order.items.length} ítems
        </p>
      </div>

      <div className="space-y-2">
        {order.items.map((item) => (
          <div
            key={item.id}
            className="text-sm text-zinc-600 dark:text-zinc-400"
          >
            {item.quantity}x {item.name}
          </div>
        ))}
      </div>

      <div className="mt-4">
        <DeliveryActions type="deliver" onAction={onDeliver} />
      </div>
    </Card>
  );
}
