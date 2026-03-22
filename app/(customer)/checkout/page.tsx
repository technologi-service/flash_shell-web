import type { Metadata } from "next";
import { CheckoutForm } from "./_components/checkout-form";

export const metadata: Metadata = {
  title: "Checkout - FlashShell",
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
        Finalizar pedido
      </h1>
      <CheckoutForm />
    </div>
  );
}
