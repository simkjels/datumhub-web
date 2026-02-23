import { Skeleton } from "@/components/Skeleton";

export default function PublisherLoading() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Header */}
      <Skeleton className="h-8 w-48 mb-2" />
      <Skeleton className="h-4 w-24 mb-8" />

      {/* Namespace chips */}
      <div className="flex gap-2 mb-10">
        {[80, 96, 72].map((w, i) => (
          <Skeleton key={i} className={`h-8 w-${w} rounded-md`} />
        ))}
      </div>

      {/* Dataset grid */}
      <Skeleton className="h-4 w-28 mb-4" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-44 rounded-lg" />
        ))}
      </div>
    </div>
  );
}
