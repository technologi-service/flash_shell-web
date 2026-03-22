import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4">
      <h2 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50">
        404
      </h2>
      <p className="text-zinc-500 dark:text-zinc-400">
        Página no encontrada.
      </p>
      <Link href="/">
        <Button variant="secondary">Volver al inicio</Button>
      </Link>
    </div>
  );
}
