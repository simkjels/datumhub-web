import { Skeleton } from "@/components/Skeleton";

export default function TagLoading() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Header */}
      <Skeleton className="h-4 w-16 mb-4" />
      <Skeleton className="h-8 w-32 mb-2" />
      <Skeleton className="h-4 w-20 mb-8" />

      {/* Dataset grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-44 rounded-lg" />
        ))}
      </div>
    </div>
  );
}
