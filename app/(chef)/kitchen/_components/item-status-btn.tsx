"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import type { ItemStatus } from "@/lib/types";

interface ItemStatusBtnProps {
  orderId: string;
  itemId: string;
  currentStatus: ItemStatus;
  onUpdate: () => void;
}

export function ItemStatusBtn({
  orderId,
  itemId,
  currentStatus,
  onUpdate,
}: ItemStatusBtnProps) {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  async function handleClick() {
    const nextStatus: ItemStatus =
      currentStatus === "pending" ? "preparing" : "ready";

    setLoading(true);
    try {
      const res = await fetch(
        `/api/proxy/kds/orders/${orderId}/items/${itemId}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: nextStatus }),
        },
      );

      if (!res.ok) {
        const err = await res.json();
        toast(err.message ?? "Error al actualizar", "error");
        return;
      }

      const data = await res.json();
      if (data.advanced) {
        toast("Todos los ítems listos - Orden ready!", "success");
      }

      onUpdate();
    } catch {
      toast("Error de conexión", "error");
    } finally {
      setLoading(false);
    }
  }

  if (currentStatus === "ready") {
    return (
      <span className="rounded-full bg-green-900 px-3 py-1 text-xs font-medium text-green-300">
        Listo
      </span>
    );
  }

  return (
    <Button
      size="sm"
      variant={currentStatus === "pending" ? "secondary" : "primary"}
      onClick={handleClick}
      disabled={loading}
    >
      {currentStatus === "pending" ? "Preparar" : "Listo"}
    </Button>
  );
}
