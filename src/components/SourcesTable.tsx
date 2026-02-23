import { fmtSize } from "@/lib/api";
import { FormatBadge } from "./FormatBadge";
import type { Source } from "@/lib/types";

export default function SourcesTable({ sources }: { sources: Source[] }) {
  return (
    <div className="rounded-lg overflow-hidden overflow-x-auto" style={{ border: "1px solid var(--color-border)" }}>
      <table className="w-full text-sm">
        <thead>
          <tr style={{ backgroundColor: "var(--color-surface-raised)", borderBottom: "1px solid var(--color-border)" }}>
            {["URL", "Format", "Size", "Checksum"].map((h) => (
              <th
                key={h}
                className="text-left text-xs font-semibold uppercase tracking-wide px-4 py-3"
                style={{ color: "var(--color-text-muted)" }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sources.map((src, i) => (
            <tr
              key={i}
              style={{
                backgroundColor: "var(--color-surface)",
                borderTop: i > 0 ? "1px solid var(--color-border)" : undefined,
              }}
            >
              <td className="px-4 py-3 max-w-xs">
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs hover:underline break-all"
                  style={{ color: "var(--color-accent)" }}
                >
                  {src.url}
                </a>
              </td>
              <td className="px-4 py-3">
                <FormatBadge format={src.format} />
              </td>
              <td className="px-4 py-3 whitespace-nowrap" style={{ color: "var(--color-text-muted)" }}>
                {fmtSize(src.size)}
              </td>
              <td className="px-4 py-3 max-w-[220px]">
                {src.checksum ? (
                  <span className="font-mono text-[0.6875rem] break-all" style={{ color: "var(--color-text-subtle)" }}>
                    {src.checksum}
                  </span>
                ) : (
                  <span style={{ color: "var(--color-text-subtle)" }}>—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
