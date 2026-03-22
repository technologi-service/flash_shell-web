import "server-only";
import { apiFetch } from "../api-client";
import type { MenuItem, Order, PaymentIntent } from "../types";

export function getMenu() {
  return apiFetch<MenuItem[]>("/consumer/menu");
}

export function createOrder(body: {
  items: { menuItemId: string; quantity: number }[];
  deliveryAddress: string;
}) {
  return apiFetch<Order>("/consumer/orders", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function getOrders() {
  return apiFetch<Order[]>("/consumer/orders");
}

export function initiatePayment(orderId: string) {
  return apiFetch<PaymentIntent>(`/consumer/orders/${orderId}/pay`, {
    method: "POST",
  });
}
