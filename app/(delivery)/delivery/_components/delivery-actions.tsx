"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface DeliveryActionsProps {
  type: "pickup" | "deliver";
  onAction: () => void | Promise<void>;
}

export function DeliveryActions({ type, onAction }: DeliveryActionsProps) {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      await onAction();
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button
      onClick={handleClick}
      disabled={loading}
      variant={type === "deliver" ? "primary" : "secondary"}
      className="w-full sm:w-auto"
    >
      {loading
        ? "Procesando..."
        : type === "pickup"
          ? "Recoger"
          : "Marcar como entregado"}
    </Button>
  );
}
