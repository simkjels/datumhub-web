"use client";

import { useRouter, useSearchParams } from "next/navigation";

const FORMATS = ["csv", "parquet", "json", "geojson", "xlsx", "tsv"];

export function FilterBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeFormat = searchParams.get("format") ?? "";
  const activeTag = searchParams.get("tag") ?? "";

  function setFormat(fmt: string) {
    const p = new URLSearchParams(searchParams.toString());
    if (fmt && fmt !== activeFormat) {
      p.set("format", fmt);
    } else {
      p.delete("format");
    }
    p.delete("offset");
    router.push(`/?${p}`);
  }

  function clearTag() {
    const p = new URLSearchParams(searchParams.toString());
    p.delete("tag");
    p.delete("offset");
    router.push(`/?${p}`);
  }

  function clearAll() {
    const p = new URLSearchParams(searchParams.toString());
    p.delete("format");
    p.delete("tag");
    p.delete("offset");
    router.push(`/?${p}`);
  }

  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {FORMATS.map((fmt) => {
        const isActive = activeFormat === fmt;
        return (
          <button
            key={fmt}
            onClick={() => setFormat(fmt)}
            className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium transition-all cursor-pointer"
            style={{
              backgroundColor: isActive ? "var(--color-accent-bg)" : "var(--color-surface-raised)",
              color: isActive ? "var(--color-accent-text)" : "var(--color-text-muted)",
              border: `1px solid ${isActive ? "var(--color-accent)" : "var(--color-border)"}`,
            }}
          >
            {fmt}
          </button>
        );
      })}

      {activeTag && (
        <span
          className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium"
          style={{
            backgroundColor: "var(--color-accent-bg)",
            color: "var(--color-accent-text)",
            border: "1px solid var(--color-accent)",
          }}
        >
          #{activeTag}
          <button
            onClick={clearTag}
            className="leading-none transition-opacity hover:opacity-60 cursor-pointer ml-0.5"
            aria-label="Clear tag filter"
          >
            ×
          </button>
        </span>
      )}

      {(activeFormat || activeTag) && (
        <button
          onClick={clearAll}
          className="px-2 py-1 rounded-full text-[11px] transition-colors cursor-pointer"
          style={{ color: "var(--color-text-subtle)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-text-muted)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text-subtle)")}
        >
          Clear
        </button>
      )}
    </div>
  );
}
