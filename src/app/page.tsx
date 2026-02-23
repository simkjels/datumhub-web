import { Suspense } from "react";
import { listPackages, getStats } from "@/lib/api";
import DatasetCard from "@/components/DatasetCard";
import SearchBar from "@/components/SearchBar";
import { StatBar } from "@/components/StatBar";
import { FilterBar } from "@/components/FilterBar";
import { Pagination } from "@/components/Pagination";

const LIMIT = 18;

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; offset?: string; format?: string; tag?: string }>;
}) {
  const { q = "", offset: rawOffset = "0", format = "", tag = "" } = await searchParams;
  const offset = Math.max(0, parseInt(rawOffset, 10) || 0);

  const [{ items, total }, stats] = await Promise.all([
    listPackages(q, LIMIT, offset, tag),
    getStats().catch(() => ({ datasets: 0, publishers: 0, sources: 0 })),
  ]);

  const isFiltered = !!(q || tag || format);
  const isEmpty = items.length === 0 && !isFiltered;
  const spRecord: Record<string, string> = { q, offset: String(offset), format, tag };

  return (
    <div>
      {/* ── Hero ── */}
      <section style={isEmpty ? undefined : { borderBottom: "1px solid var(--color-border)" }}>
        <div className="max-w-2xl mx-auto px-6 py-16 text-center">
          <h1
            className="text-3xl sm:text-4xl font-bold mb-3"
            style={{ color: "var(--color-text)", letterSpacing: "-0.03em", lineHeight: "1.15" }}
          >
            Open data, one pull away.
          </h1>
          <p
            className="text-sm mb-8 max-w-sm mx-auto"
            style={{ color: "var(--color-text-muted)", lineHeight: "1.6" }}
          >
            Discover and download datasets from publishers worldwide.
          </p>

          <Suspense>
            <SearchBar defaultValue={q} />
          </Suspense>

          {stats.datasets > 0 && !isFiltered && (
            <div className="mt-5">
              <StatBar
                datasetCount={stats.datasets}
                publisherCount={stats.publishers}
                sourceCount={stats.sources}
              />
            </div>
          )}

          {/* Empty state — shown inline in hero when registry has nothing */}
          {isEmpty && (
            <div className="mt-12 pt-8" style={{ borderTop: "1px solid var(--color-border)" }}>
              <p className="text-sm mb-2" style={{ color: "var(--color-text-muted)" }}>
                No datasets published yet.
              </p>
              <p className="text-xs" style={{ color: "var(--color-text-subtle)" }}>
                Be the first —{" "}
                <a href="/register" className="hover:underline" style={{ color: "var(--color-accent)" }}>
                  create an account
                </a>
                {" "}and run{" "}
                <code
                  className="font-mono text-[11px] px-1.5 py-0.5 rounded"
                  style={{
                    backgroundColor: "var(--color-surface-raised)",
                    color: "var(--color-text)",
                  }}
                >
                  datum publish
                </code>
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── Catalog (only shown when there are items or active filters) ── */}
      {!isEmpty && (
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between gap-4 mb-5 flex-wrap">
            <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
              {isFiltered ? (
                <>
                  <span className="font-medium" style={{ color: "var(--color-text)" }}>{total}</span>
                  {" "}result{total !== 1 ? "s" : ""}
                  {q && <> for <span className="font-medium" style={{ color: "var(--color-text)" }}>&ldquo;{q}&rdquo;</span></>}
                  {tag && <> tagged <span className="font-medium" style={{ color: "var(--color-accent)" }}>#{tag}</span></>}
                </>
              ) : (
                <>
                  <span className="font-medium" style={{ color: "var(--color-text)" }}>{total}</span>
                  {" "}dataset{total !== 1 ? "s" : ""}
                </>
              )}
            </p>

            <Suspense>
              <FilterBar />
            </Suspense>
          </div>

          {items.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
                {items.map((pkg) => (
                  <DatasetCard key={`${pkg.id}@${pkg.version}`} pkg={pkg} />
                ))}
              </div>
              <Pagination offset={offset} limit={LIMIT} total={total} searchParams={spRecord} />
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-sm font-medium mb-1.5" style={{ color: "var(--color-text)" }}>
                No results found
              </p>
              <p className="text-xs mb-4" style={{ color: "var(--color-text-muted)" }}>
                Try a different search or remove filters.
              </p>
              <a
                href="/"
                className="text-xs font-medium hover:underline"
                style={{ color: "var(--color-accent)" }}
              >
                Browse all datasets →
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
