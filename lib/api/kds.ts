import "server-only";
import { apiFetch } from "../api-client";
import type { Order } from "../types";

export function getKdsOrders() {
  return apiFetch<Order[]>("/kds/orders");
}

export function updateItemStatus(
  orderId: string,
  itemId: string,
  status: "preparing" | "ready",
) {
  return apiFetch<{ advanced?: boolean }>(`/kds/orders/${orderId}/items/${itemId}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export function toggleAvailability(menuItemId: string, isAvailable: boolean) {
  return apiFetch(`/kds/menu/${menuItemId}/availability`, {
    method: "PATCH",
    body: JSON.stringify({ isAvailable }),
  });
}
