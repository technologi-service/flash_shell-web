"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useWebSocket } from "@/hooks/use-websocket";
import { Card } from "@/components/ui/card";
import { OrderStatusBadge } from "@/components/order-status-badge";
import { Badge } from "@/components/ui/badge";
import { formatPrice, formatDate } from "@/lib/utils";
import { ITEM_STATUS_LABELS, ORDER_STATUS_LABELS } from "@/lib/constants";
import { useToast } from "@/components/ui/toast";
import type { Order, WsMessage, OrderStatus } from "@/lib/types";

const STATUS_STEPS: OrderStatus[] = [
  "pending",
  "confirmed",
  "preparing",
  "ready_for_pickup",
  "picked_up",
  "delivered",
];

export function OrderTracker({ orderId }: { orderId: string }) {
  const router = useRouter();
  const { toast } = useToast();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchOrder = useCallback(async () => {
    try {
      const res = await fetch("/api/proxy/consumer/orders");
      if (res.ok) {
        const orders: Order[] = await res.json();
        const found = orders.find((o) => o.id === orderId);
        if (found) setOrder(found);
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    fetchOrder();
  }, [fetchOrder]);

  const handleEvent = useCallback(
    (event: WsMessage) => {
      if (event.event === "order_confirmed") {
        toast("Tu pedido ha sido confirmado", "success");
      } else if (event.event === "order_picked_up") {
        toast("Tu pedido va en camino", "info");
      } else if (event.event === "order_delivered") {
        toast("Tu pedido ha sido entregado", "success");
      }
      fetchOrder();
    },
    [fetchOrder, toast],
  );

  useWebSocket(`order:${orderId}`, handleEvent);

  if (loading) {
    return (
      <Card>
        <div className="animate-pulse space-y-3">
          <div className="h-6 w-1/3 rounded bg-zinc-200 dark:bg-zinc-700" />
          <div className="h-4 w-full rounded bg-zinc-200 dark:bg-zinc-700" />
          <div className="h-4 w-2/3 rounded bg-zinc-200 dark:bg-zinc-700" />
        </div>
      </Card>
    );
  }

  if (!order) {
    return (
      <Card>
        <p className="text-zinc-500">Pedido no encontrado.</p>
      </Card>
    );
  }

  const currentStep = STATUS_STEPS.indexOf(order.status);

  return (
    <div className="space-y-6">
      {/* Status Timeline */}
      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-zinc-900 dark:text-zinc-50">
            Estado del pedido
          </h2>
          <OrderStatusBadge status={order.status} />
        </div>

        <div className="flex items-center gap-1">
          {STATUS_STEPS.map((step, i) => (
            <div key={step} className="flex flex-1 items-center">
              <div
                className={`h-2 w-full rounded-full ${
                  i <= currentStep
                    ? "bg-orange-500"
                    : "bg-zinc-200 dark:bg-zinc-700"
                }`}
              />
            </div>
          ))}
        </div>

        <div className="mt-2 flex justify-between text-xs text-zinc-500">
          <span>Pendiente</span>
          <span>Entregado</span>
        </div>
      </Card>

      {/* Order Info */}
      <Card>
        <h2 className="mb-3 font-semibold text-zinc-900 dark:text-zinc-50">
          Detalles
        </h2>
        <div className="space-y-1 text-sm">
          <p className="text-zinc-500">
            Fecha: {formatDate(order.createdAt)}
          </p>
          <p className="text-zinc-500">
            Dirección: {order.deliveryAddress}
          </p>
        </div>
      </Card>

      {/* Items */}
      <Card>
        <h2 className="mb-3 font-semibold text-zinc-900 dark:text-zinc-50">
          Ítems
        </h2>
        <div className="space-y-2">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between text-sm"
            >
              <div className="flex items-center gap-2">
                <span className="text-zinc-700 dark:text-zinc-300">
                  {item.quantity}x {item.name}
                </span>
                <Badge
                  variant={
                    item.status === "ready"
                      ? "success"
                      : item.status === "preparing"
                        ? "warning"
                        : "muted"
                  }
                >
                  {ITEM_STATUS_LABELS[item.status]}
                </Badge>
              </div>
              <span className="font-medium">
                {formatPrice(item.price)}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 border-t border-zinc-200 pt-3 dark:border-zinc-700">
          <div className="flex justify-between font-bold">
            <span>Total</span>
            <span className="text-orange-600">{formatPrice(order.total)}</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
