// ── Auth & Users ──

export type UserRole = "customer" | "chef" | "delivery" | "admin";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface AuthSession {
  user: User;
  session: {
    token: string;
  };
}

// ── Menu ──

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string; // comes as string from API, e.g. "8.50"
  imageUrl?: string;
  isAvailable: boolean;
  category?: string;
}

// ── Orders ──

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "ready_for_pickup"
  | "picked_up"
  | "delivered"
  | "cancelled";

export type ItemStatus = "pending" | "preparing" | "ready";

export interface OrderItem {
  id: string;
  menuItemId: string;
  name: string;
  quantity: number;
  price: string;
  status: ItemStatus;
}

export interface Order {
  id: string;
  status: OrderStatus;
  items: OrderItem[];
  deliveryAddress: string;
  total: string;
  createdAt: string; // ISO 8601
  updatedAt: string;
}

// ── Cart ──

export interface CartItem {
  menuItemId: string;
  name: string;
  price: string;
  quantity: number;
}

// ── Stripe ──

export interface PaymentIntent {
  clientSecret: string;
}

// ── Cashflow ──

export interface CashflowReport {
  from: string;
  to: string;
  totalRevenue: string;
  orderCount: number;
}

// ── API Error ──

export interface ApiError {
  error: string;
  message: string;
  details?: { field: string; message: string }[];
}

// ── WebSocket ──

export interface WsMessage {
  channel: string;
  event: string;
  orderId?: string;
  itemId?: string;
  status?: string;
  courierId?: string;
  [key: string]: unknown;
}
