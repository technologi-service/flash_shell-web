"use client";

import { useState, useCallback } from "react";
import { useWebSocket } from "@/hooks/use-websocket";
import { useToast } from "@/components/ui/toast";
import { Card } from "@/components/ui/card";
import { OrderStatusBadge } from "@/components/order-status-badge";
import { formatDate, formatPrice } from "@/lib/utils";
import type { Order, WsMessage } from "@/lib/types";

export function ActiveOrdersTable({
  initialOrders,
}: {
  initialOrders: Order[];
}) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const { toast } = useToast();

  const fetchOrders = useCallback(async () => {
    try {
      const res = await fetch("/api/proxy/control/orders/active");
      if (res.ok) {
        const data: Order[] = await res.json();
        setOrders(data);
      }
    } catch {
      // silently fail
    }
  }, []);

  const handleEvent = useCallback(
    (event: WsMessage) => {
      if (event.event === "order_picked_up") {
        toast("Orden recogida por courier", "info");
      } else if (event.event === "order_delivered") {
        toast("Orden entregada", "success");
      }
      fetchOrders();
    },
    [fetchOrders, toast],
  );

  useWebSocket("control", handleEvent);

  if (orders.length === 0) {
    return (
      <Card>
        <p className="text-center text-zinc-500 dark:text-zinc-400">
          No hay órdenes activas.
        </p>
      </Card>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-zinc-200 dark:border-zinc-700">
            <th className="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">
              ID
            </th>
            <th className="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">
              Estado
            </th>
            <th className="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">
              Ítems
            </th>
            <th className="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">
              Total
            </th>
            <th className="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">
              Dirección
            </th>
            <th className="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">
              Fecha
            </th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr
              key={order.id}
              className="border-b border-zinc-100 dark:border-zinc-800"
            >
              <td className="px-4 py-3 font-mono text-xs text-zinc-900 dark:text-zinc-50">
                {order.id.slice(0, 8)}
              </td>
              <td className="px-4 py-3">
                <OrderStatusBadge status={order.status} />
              </td>
              <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                {order.items.length}
              </td>
              <td className="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-50">
                {formatPrice(order.total)}
              </td>
              <td className="max-w-[200px] truncate px-4 py-3 text-zinc-600 dark:text-zinc-400">
                {order.deliveryAddress}
              </td>
              <td className="px-4 py-3 text-zinc-500">
                {formatDate(order.createdAt)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
