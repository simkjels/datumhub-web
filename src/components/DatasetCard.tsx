"use client";

import Link from "next/link";
import { fmtVersion, fmtSize } from "@/lib/api";
import type { Package } from "@/lib/types";
import { FormatBadge } from "./FormatBadge";
import { useState } from "react";

export default function DatasetCard({ pkg }: { pkg: Package }) {
  const [publisher, namespace, dataset] = pkg.id.split("/");
  const href = `/${publisher}/${namespace}/${dataset}`;
  const totalSize = pkg.sources.reduce((s, src) => s + (src.size ?? 0), 0);
  const formats = [...new Set(pkg.sources.map((s) => s.format.toLowerCase()))];
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="group relative flex flex-col rounded-lg p-4 transition-all duration-150"
      style={{
        backgroundColor: "var(--color-surface)",
        border: `1px solid ${hovered ? "var(--color-border-hover)" : "var(--color-border)"}`,
        boxShadow: hovered ? "0 4px 16px rgba(0,0,0,0.07)" : "0 1px 2px rgba(0,0,0,0.04)",
        transform: hovered ? "translateY(-1px)" : undefined,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Main click target — stretched link behind content */}
      <Link href={href} className="absolute inset-0 rounded-lg" aria-label={pkg.title} />

      {/* Breadcrumb */}
      <p className="relative z-10 text-[10px] font-mono mb-2 leading-none flex items-center gap-0.5" style={{ color: "var(--color-text-subtle)" }}>
        <Link
          href={`/${publisher}`}
          className="transition-colors hover:underline hover:text-[var(--color-accent)]"
          style={{ color: "var(--color-text-subtle)" }}
        >
          {publisher}
        </Link>
        <span className="mx-0.5">/</span>
        <Link
          href={`/${publisher}/${namespace}`}
          className="transition-colors hover:underline hover:text-[var(--color-accent)]"
          style={{ color: "var(--color-text-subtle)" }}
        >
          {namespace}
        </Link>
        <span className="mx-0.5">/</span>
        <span style={{ color: "var(--color-text-muted)" }}>{dataset}</span>
      </p>

      {/* Title */}
      <h3
        className="relative z-10 font-semibold text-sm leading-snug mb-1.5 line-clamp-1 transition-colors group-hover:opacity-80"
        style={{ color: "var(--color-text)" }}
      >
        {pkg.title}
      </h3>

      {/* Description */}
      {pkg.description ? (
        <p
          className="relative z-10 text-xs line-clamp-2 leading-relaxed mb-auto"
          style={{ color: "var(--color-text-muted)" }}
        >
          {pkg.description}
        </p>
      ) : (
        <div className="flex-1" />
      )}

      {/* Footer */}
      <div
        className="relative z-10 flex items-center gap-1.5 flex-wrap mt-3 pt-3"
        style={{ borderTop: "1px solid var(--color-border)" }}
      >
        {formats.map((f) => (
          <FormatBadge key={f} format={f} />
        ))}
        <div className="ml-auto flex items-center gap-2 text-[10px] font-mono" style={{ color: "var(--color-text-subtle)" }}>
          {totalSize > 0 && <span>{fmtSize(totalSize)}</span>}
          <span>{fmtVersion(pkg.version)}</span>
        </div>
      </div>

      {/* Tags */}
      {pkg.tags && pkg.tags.length > 0 && (
        <div className="relative z-10 mt-2 flex gap-2 flex-wrap">
          {pkg.tags.slice(0, 4).map((tag) => (
            <Link
              key={tag}
              href={`/tags/${encodeURIComponent(tag)}`}
              className="text-[10px] transition-colors hover:underline"
              style={{ color: "var(--color-accent)" }}
            >
              #{tag}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
