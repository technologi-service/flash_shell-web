"use client";

import { useState } from "react";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { getStripe } from "@/lib/stripe";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface PaymentFormProps {
  clientSecret: string;
  orderId: string;
  onSuccess: () => void;
}

export function PaymentForm({
  clientSecret,
  orderId,
  onSuccess,
}: PaymentFormProps) {
  return (
    <Elements stripe={getStripe()} options={{ clientSecret }}>
      <CheckoutFormInner orderId={orderId} onSuccess={onSuccess} />
    </Elements>
  );
}

function CheckoutFormInner({
  orderId,
  onSuccess,
}: {
  orderId: string;
  onSuccess: () => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError(null);

    const { error: stripeError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/order-confirmed?orderId=${orderId}`,
      },
    });

    if (stripeError) {
      setError(stripeError.message ?? "Error en el pago");
      setLoading(false);
    } else {
      onSuccess();
    }
  }

  return (
    <Card>
      <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
        Pago
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <PaymentElement />

        {error && (
          <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950 dark:text-red-400">
            {error}
          </div>
        )}

        <Button
          type="submit"
          className="w-full"
          size="lg"
          disabled={!stripe || loading}
        >
          {loading ? "Procesando pago..." : "Pagar"}
        </Button>
      </form>
    </Card>
  );
}
