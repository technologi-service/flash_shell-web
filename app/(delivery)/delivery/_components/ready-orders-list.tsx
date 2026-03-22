"use client";

import { useState, useCallback } from "react";
import { useWebSocket } from "@/hooks/use-websocket";
import { useToast } from "@/components/ui/toast";
import { ActiveDelivery } from "./active-delivery";
import { DeliveryActions } from "./delivery-actions";
import { GpsTracker } from "./gps-tracker";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { Order, WsMessage } from "@/lib/types";

export function ReadyOrdersList({
  initialOrders,
}: {
  initialOrders: Order[];
}) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const { toast } = useToast();

  const fetchOrders = useCallback(async () => {
    try {
      const res = await fetch("/api/proxy/logistics/orders/ready");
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
      if (event.event === "order_ready_for_pickup") {
        toast("Nueva orden lista para recoger", "info");
      }
      fetchOrders();
    },
    [fetchOrders, toast],
  );

  useWebSocket("logistics", handleEvent);

  async function handlePickup(orderId: string) {
    try {
      const res = await fetch(
        `/api/proxy/logistics/orders/${orderId}/status`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "picked_up" }),
        },
      );

      if (!res.ok) {
        const err = await res.json();
        const errorMessages: Record<string, string> = {
          ALREADY_CLAIMED: "Esta orden ya fue recogida por otro courier",
          COURIER_BUSY: "Ya tienes una entrega activa",
          INVALID_TRANSITION: "Transición de estado inválida",
        };
        toast(errorMessages[err.error] ?? err.message, "error");
        return;
      }

      const order = orders.find((o) => o.id === orderId);
      if (order) {
        setActiveOrder({ ...order, status: "picked_up" });
      }
      toast("Orden recogida", "success");
      fetchOrders();
    } catch {
      toast("Error de conexión", "error");
    }
  }

  async function handleDeliver() {
    if (!activeOrder) return;

    try {
      const res = await fetch(
        `/api/proxy/logistics/orders/${activeOrder.id}/status`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "delivered" }),
        },
      );

      if (!res.ok) {
        const err = await res.json();
        toast(err.message ?? "Error al entregar", "error");
        return;
      }

      toast("Orden entregada", "success");
      setActiveOrder(null);
      fetchOrders();
    } catch {
      toast("Error de conexión", "error");
    }
  }

  return (
    <div className="space-y-6">
      {/* GPS Tracker - active when delivering */}
      <GpsTracker active={!!activeOrder} />

      {/* Active Delivery */}
      {activeOrder && (
        <ActiveDelivery order={activeOrder} onDeliver={handleDeliver} />
      )}

      {/* Ready Orders */}
      {!activeOrder && (
        <div className="space-y-3">
          {orders.length === 0 ? (
            <Card>
              <p className="text-center text-zinc-500 dark:text-zinc-400">
                No hay órdenes listas para recoger.
              </p>
            </Card>
          ) : (
            orders.map((order) => (
              <Card key={order.id}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-mono text-sm font-bold text-zinc-900 dark:text-zinc-50">
                      #{order.id.slice(0, 8)}
                    </p>
                    <p className="mt-1 text-sm text-zinc-500">
                      {order.items.length} ítems &middot;{" "}
                      {formatDate(order.createdAt)}
                    </p>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                      {order.deliveryAddress}
                    </p>
                  </div>
                  <DeliveryActions
                    type="pickup"
                    onAction={() => handlePickup(order.id)}
                  />
                </div>
              </Card>
            ))
          )}
        </div>
      )}
    </div>
  );
}
