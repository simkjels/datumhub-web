"use client";

import Link from "next/link";

interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-1.5 font-mono text-sm"
      style={{ color: "var(--color-text-muted)" }}
    >
      {crumbs.map((crumb, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <span style={{ color: "var(--color-border-hover)" }}>/</span>}
          {crumb.href ? (
            <Link
              href={crumb.href}
              className="transition-colors hover:underline"
              style={{ color: "var(--color-text-muted)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-text)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text-muted)")}
            >
              {crumb.label}
            </Link>
          ) : (
            <span className="font-medium" style={{ color: "var(--color-text)" }}>
              {crumb.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
