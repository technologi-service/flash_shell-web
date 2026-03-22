"use client";

import { Button } from "@/components/ui/button";

export function AddToCartBtn({ onAdd }: { onAdd: () => void }) {
  return (
    <Button size="sm" onClick={onAdd}>
      Agregar
    </Button>
  );
}
