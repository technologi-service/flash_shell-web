import "server-only";
import { apiFetch } from "../api-client";
import type { Order, CashflowReport } from "../types";

export function getActiveOrders() {
  return apiFetch<Order[]>("/control/orders/active");
}

export function getCashflow(from: string, to: string) {
  return apiFetch<CashflowReport>(
    `/control/reports/cashflow?from=${from}&to=${to}`,
  );
}
