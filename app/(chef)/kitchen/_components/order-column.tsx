"use client";

import { formatDate } from "@/lib/utils";
import { ItemStatusBtn } from "./item-status-btn";
import type { Order } from "@/lib/types";

export function OrderColumn({
  order,
  onUpdate,
}: {
  order: Order;
  onUpdate: () => void;
}) {
  return (
    <div className="rounded-xl border border-zinc-700 bg-zinc-900 p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-sm font-bold text-zinc-50">
          #{order.id.slice(0, 8)}
        </span>
        <span className="text-xs text-zinc-400">
          {formatDate(order.createdAt)}
        </span>
      </div>

      <div className="space-y-2">
        {order.items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-lg bg-zinc-800 px-3 py-2"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold text-zinc-300">
                {item.quantity}x
              </span>
              <span className="text-sm text-zinc-100">{item.name}</span>
            </div>
            <ItemStatusBtn
              orderId={order.id}
              itemId={item.id}
              currentStatus={item.status}
              onUpdate={onUpdate}
            />
          </div>
        ))}
      </div>

      <div className="mt-3 text-xs text-zinc-500">
        {order.deliveryAddress}
      </div>
    </div>
  );
}
