"use client";

import { useGeolocation } from "@/hooks/use-geolocation";
import { Badge } from "@/components/ui/badge";

export function GpsTracker({ active }: { active: boolean }) {
  const { position, error } = useGeolocation(active);

  if (!active) return null;

  return (
    <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
      {error ? (
        <Badge variant="danger">GPS: {error}</Badge>
      ) : position ? (
        <Badge variant="success">
          GPS activo ({position.lat.toFixed(4)}, {position.lng.toFixed(4)})
        </Badge>
      ) : (
        <Badge variant="warning">Obteniendo ubicación...</Badge>
      )}
    </div>
  );
}
