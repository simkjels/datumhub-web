const FORMAT_KEYS = new Set(["csv", "parquet", "json", "geojson", "xlsx", "tsv"]);

export function FormatBadge({ format }: { format: string }) {
  const f = format.toLowerCase();
  const key = FORMAT_KEYS.has(f) ? f : "default";
  return (
    <span
      className="inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-mono font-medium"
      style={{
        backgroundColor: `var(--format-${key}-bg)`,
        color: `var(--format-${key}-text)`,
        border: `1px solid var(--format-${key}-border)`,
      }}
    >
      {f}
    </span>
  );
}
