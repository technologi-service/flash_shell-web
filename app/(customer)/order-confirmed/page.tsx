import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Pedido confirmado - FlashShell",
};

export default async function OrderConfirmedPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>;
}) {
  const { orderId } = await searchParams;

  return (
    <div className="mx-auto max-w-md pt-12">
      <Card className="text-center">
        <div className="mb-4 text-5xl">&#10003;</div>
        <h1 className="mb-2 text-xl font-bold text-zinc-900 dark:text-zinc-50">
          Pago recibido
        </h1>
        <p className="mb-6 text-sm text-zinc-500 dark:text-zinc-400">
          Tu pedido está siendo procesado. Recibirás actualizaciones en tiempo
          real.
        </p>
        <div className="flex flex-col gap-2">
          {orderId && (
            <Link href={`/orders/${orderId}`}>
              <Button className="w-full">Seguir mi pedido</Button>
            </Link>
          )}
          <Link href="/orders">
            <Button variant="secondary" className="w-full">
              Ver mis pedidos
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
