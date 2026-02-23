import { Skeleton } from "@/components/Skeleton";

export default function DatasetLoading() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <Skeleton className="h-4 w-48 mb-6" />

      {/* Title block */}
      <Skeleton className="h-8 w-3/4 mb-3" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-5/6 mb-6" />

      {/* Meta row */}
      <div className="flex gap-4 mb-8">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-24" />
      </div>

      {/* CopySnippet area */}
      <Skeleton className="h-6 w-40 mb-3" />
      <Skeleton className="h-20 rounded-lg mb-8" />

      {/* Sources table */}
      <Skeleton className="h-6 w-32 mb-3" />
      <Skeleton className="h-36 rounded-lg" />
    </div>
  );
}
