import Link from "next/link";

interface PaginationProps {
  offset: number;
  limit: number;
  total: number;
  searchParams: Record<string, string>;
}

export function Pagination({ offset, limit, total, searchParams }: PaginationProps) {
  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = Math.ceil(total / limit);

  if (totalPages <= 1) return null;

  function buildHref(newOffset: number) {
    const p = new URLSearchParams(searchParams);
    p.set("offset", String(newOffset));
    return `/?${p}`;
  }

  const hasPrev = offset > 0;
  const hasNext = offset + limit < total;

  return (
    <div className="flex items-center justify-center gap-4 text-sm">
      {hasPrev ? (
        <Link
          href={buildHref(Math.max(0, offset - limit))}
          className="px-4 py-2 rounded-lg transition-colors"
          style={{ border: "1px solid var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-muted)" }}
        >
          ← Previous
        </Link>
      ) : (
        <span className="px-4 py-2 cursor-default select-none" style={{ color: "var(--color-text-subtle)" }}>← Previous</span>
      )}

      <span style={{ color: "var(--color-text-muted)" }}>
        Page {currentPage} of {totalPages}
      </span>

      {hasNext ? (
        <Link
          href={buildHref(offset + limit)}
          className="px-4 py-2 rounded-lg transition-colors"
          style={{ border: "1px solid var(--color-border)", backgroundColor: "var(--color-surface)", color: "var(--color-text-muted)" }}
        >
          Next →
        </Link>
      ) : (
        <span className="px-4 py-2 cursor-default select-none" style={{ color: "var(--color-text-subtle)" }}>Next →</span>
      )}
    </div>
  );
}
