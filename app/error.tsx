"use client";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4">
      <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
        Algo salió mal
      </h2>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        {error.message || "Ocurrió un error inesperado."}
      </p>
      <Button onClick={reset}>Intentar de nuevo</Button>
    </div>
  );
}
