import { Badge } from "@/components/ui/badge";
import { ORDER_STATUS_LABELS } from "@/lib/constants";
import type { OrderStatus } from "@/lib/types";

const statusVariant: Record<
  OrderStatus,
  "default" | "success" | "warning" | "danger" | "info" | "muted"
> = {
  pending: "muted",
  confirmed: "info",
  preparing: "warning",
  ready_for_pickup: "success",
  picked_up: "info",
  delivered: "success",
  cancelled: "danger",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <Badge variant={statusVariant[status]}>
      {ORDER_STATUS_LABELS[status]}
    </Badge>
  );
}
