import { Skeleton } from "@/components/ui/skeleton";

export default function DeliveryLoading() {
  return (
    <div>
      <Skeleton className="mb-6 h-8 w-32" />
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-32" />
        ))}
      </div>
    </div>
  );
}
