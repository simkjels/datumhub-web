import { Suspense } from "react";
import { listPackages } from "@/lib/api";
import DatasetCard from "@/components/DatasetCard";
import SearchBar from "@/components/SearchBar";

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; offset?: string }>;
}) {
  const { q = "", offset: rawOffset = "0" } = await searchParams;
  const offset = Math.max(0, parseInt(rawOffset, 10) || 0);
  const limit = 24;

  const { items, total, has_next, has_prev } = await listPackages(q, limit, offset);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Hero */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">
          Open Data Catalog
        </h1>
        <p className="text-slate-500 mb-6">
          {total > 0
            ? q
              ? `${total} result${total !== 1 ? "s" : ""} for "${q}"`
              : `${total} dataset${total !== 1 ? "s" : ""} published`
            : "No datasets yet"}
        </p>
        <Suspense>
          <SearchBar defaultValue={q} />
        </Suspense>
      </div>

      {/* Grid */}
      {items.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {items.map((pkg) => (
              <DatasetCard key={`${pkg.id}@${pkg.version}`} pkg={pkg} />
            ))}
          </div>

          {/* Pagination */}
          {(has_prev || has_next) && (
            <div className="flex justify-center gap-3">
              {has_prev && (
                <a
                  href={`/?q=${encodeURIComponent(q)}&offset=${Math.max(0, offset - limit)}`}
                  className="px-4 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700 hover:border-blue-300 hover:text-blue-600 transition-colors"
                >
                  ← Previous
                </a>
              )}
              {has_next && (
                <a
                  href={`/?q=${encodeURIComponent(q)}&offset=${offset + limit}`}
                  className="px-4 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700 hover:border-blue-300 hover:text-blue-600 transition-colors"
                >
                  Next →
                </a>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-20 text-slate-400">
          {q ? (
            <>
              <p className="text-lg font-medium mb-2">No results for &ldquo;{q}&rdquo;</p>
              <a href="/" className="text-sm text-blue-600 hover:underline">
                Browse all datasets →
              </a>
            </>
          ) : (
            <>
              <p className="text-lg font-medium mb-2">No datasets published yet</p>
              <p className="text-sm">
                Be the first —{" "}
                <a href="/register" className="text-blue-600 hover:underline">
                  create an account
                </a>{" "}
                and run{" "}
                <code className="font-mono bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-xs">
                  datum publish
                </code>
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
