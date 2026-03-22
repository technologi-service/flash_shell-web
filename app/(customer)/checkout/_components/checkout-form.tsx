"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../menu/_components/cart-drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { formatPrice, parsePrice } from "@/lib/utils";
import { useToast } from "@/components/ui/toast";
import { PaymentForm } from "./payment-form";

export function CheckoutForm() {
  const router = useRouter();
  const { items, total, clearCart } = useCart();
  const { toast } = useToast();
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);

  if (items.length === 0 && !clientSecret) {
    return (
      <Card className="text-center">
        <p className="text-zinc-500 dark:text-zinc-400">
          Tu carrito está vacío.
        </p>
        <Button
          variant="secondary"
          className="mt-4"
          onClick={() => router.push("/menu")}
        >
          Ir al menú
        </Button>
      </Card>
    );
  }

  async function handleCreateOrder() {
    if (!address.trim()) {
      toast("Ingresa una dirección de entrega", "error");
      return;
    }

    setLoading(true);
    try {
      // Create order
      const orderRes = await fetch("/api/proxy/consumer/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            menuItemId: i.menuItemId,
            quantity: i.quantity,
          })),
          deliveryAddress: address,
        }),
      });

      if (!orderRes.ok) {
        const err = await orderRes.json();
        toast(err.message ?? "Error al crear el pedido", "error");
        return;
      }

      const order = await orderRes.json();
      setOrderId(order.id);

      // Initiate payment
      const payRes = await fetch(`/api/proxy/consumer/orders/${order.id}/pay`, {
        method: "POST",
      });

      if (!payRes.ok) {
        const err = await payRes.json();
        toast(err.message ?? "Error al iniciar el pago", "error");
        return;
      }

      const { clientSecret: secret } = await payRes.json();
      setClientSecret(secret);
    } catch {
      toast("Error de conexión", "error");
    } finally {
      setLoading(false);
    }
  }

  if (clientSecret && orderId) {
    return (
      <PaymentForm
        clientSecret={clientSecret}
        orderId={orderId}
        onSuccess={() => {
          clearCart();
          router.push("/order-confirmed");
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Resumen del pedido
        </h2>
        <div className="space-y-2">
          {items.map((item) => (
            <div
              key={item.menuItemId}
              className="flex justify-between text-sm"
            >
              <span className="text-zinc-700 dark:text-zinc-300">
                {item.quantity}x {item.name}
              </span>
              <span className="font-medium text-zinc-900 dark:text-zinc-50">
                {formatPrice(parsePrice(item.price) * item.quantity)}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 border-t border-zinc-200 pt-3 dark:border-zinc-700">
          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span className="text-orange-600">{formatPrice(total)}</span>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Dirección de entrega
        </h2>
        <Input
          id="address"
          placeholder="Calle, número, colonia, CP"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </Card>

      <Button
        className="w-full"
        size="lg"
        onClick={handleCreateOrder}
        disabled={loading}
      >
        {loading ? "Procesando..." : "Continuar al pago"}
      </Button>
    </div>
  );
}
