"use client";

import type { MenuItem } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";
import { AddToCartBtn } from "./add-to-cart-btn";
import { useCart } from "./cart-drawer";

export function MenuGrid({ items }: { items: MenuItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <MenuItemCard key={item.id} item={item} />
      ))}
      {items.length === 0 && (
        <p className="col-span-full text-center text-zinc-500 dark:text-zinc-400">
          No hay ítems disponibles en este momento.
        </p>
      )}
    </div>
  );
}

function MenuItemCard({ item }: { item: MenuItem }) {
  const { addItem } = useCart();

  return (
    <Card className="flex flex-col justify-between">
      <div>
        <div className="mb-2 flex items-start justify-between">
          <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
            {item.name}
          </h3>
          {!item.isAvailable && <Badge variant="muted">Agotado</Badge>}
        </div>
        <p className="mb-3 text-sm text-zinc-500 dark:text-zinc-400">
          {item.description}
        </p>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-orange-600">
          {formatPrice(item.price)}
        </span>
        {item.isAvailable && (
          <AddToCartBtn
            onAdd={() =>
              addItem({
                menuItemId: item.id,
                name: item.name,
                price: item.price,
                quantity: 1,
              })
            }
          />
        )}
      </div>
    </Card>
  );
}
