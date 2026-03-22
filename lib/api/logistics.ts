import "server-only";
import { apiFetch } from "../api-client";
import type { Order } from "../types";

export function getReadyOrders() {
  return apiFetch<Order[]>("/logistics/orders/ready");
}

export function getOrderDetail(orderId: string) {
  return apiFetch<Order>(`/logistics/orders/${orderId}`);
}

export function updateOrderStatus(
  orderId: string,
  status: "picked_up" | "delivered",
) {
  return apiFetch(`/logistics/orders/${orderId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export function sendLocation(lat: number, lng: number) {
  return apiFetch("/couriers/location", {
    method: "POST",
    body: JSON.stringify({ lat, lng }),
  });
}
