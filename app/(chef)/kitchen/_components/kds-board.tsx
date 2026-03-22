"use client";

import { useState, useCallback } from "react";
import { useWebSocket } from "@/hooks/use-websocket";
import { useToast } from "@/components/ui/toast";
import { OrderColumn } from "./order-column";
import type { Order, WsMessage } from "@/lib/types";

export function KdsBoard({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const { toast } = useToast();

  const fetchOrders = useCallback(async () => {
    try {
      const res = await fetch("/api/proxy/kds/orders");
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
      if (event.event === "new_order") {
        toast("Nueva orden recibida", "info");
      } else if (event.event === "order_ready") {
        toast("Orden lista para recoger", "success");
      }
      fetchOrders();
    },
    [fetchOrders, toast],
  );

  useWebSocket("kds", handleEvent);

  const confirmed = orders.filter((o) => o.status === "confirmed");
  const preparing = orders.filter((o) => o.status === "preparing");

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-zinc-50">
          Kitchen Display
        </h1>
        <span className="text-sm text-zinc-400">
          {orders.length} órdenes activas
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 text-lg font-semibold text-yellow-400">
            Confirmadas ({confirmed.length})
          </h2>
          <div className="space-y-3">
            {confirmed.map((order) => (
              <OrderColumn
                key={order.id}
                order={order}
                onUpdate={fetchOrders}
              />
            ))}
            {confirmed.length === 0 && (
              <p className="text-sm text-zinc-500">Sin órdenes confirmadas</p>
            )}
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-semibold text-orange-400">
            En preparación ({preparing.length})
          </h2>
          <div className="space-y-3">
            {preparing.map((order) => (
              <OrderColumn
                key={order.id}
                order={order}
                onUpdate={fetchOrders}
              />
            ))}
            {preparing.length === 0 && (
              <p className="text-sm text-zinc-500">Sin órdenes en preparación</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
