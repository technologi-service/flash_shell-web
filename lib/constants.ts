import type { UserRole, OrderStatus, ItemStatus } from "./types";

export const ROLE_HOME_ROUTES: Record<UserRole, string> = {
  customer: "/menu",
  chef: "/kitchen",
  delivery: "/delivery",
  admin: "/dashboard",
};

export const ROLE_ALLOWED_PATHS: Record<UserRole, string[]> = {
  customer: ["/menu", "/orders", "/checkout", "/order-confirmed"],
  chef: ["/kitchen"],
  delivery: ["/delivery"],
  admin: ["/dashboard"],
};

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pendiente",
  confirmed: "Confirmada",
  preparing: "En preparación",
  ready_for_pickup: "Lista para recoger",
  picked_up: "En camino",
  delivered: "Entregada",
  cancelled: "Cancelada",
};

export const ITEM_STATUS_LABELS: Record<ItemStatus, string> = {
  pending: "Pendiente",
  preparing: "Preparando",
  ready: "Listo",
};

export const PUBLIC_PATHS = ["/login", "/register"];
