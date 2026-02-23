"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getMe, unpublishPackage, fmtVersion } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { Skeleton } from "@/components/Skeleton";
import type { Package } from "@/lib/types";

export default function MePage() {
  const { token, username } = useAuth();
  const router = useRouter();
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removing, setRemoving] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      router.replace("/login");
      return;
    }
    getMe(token)
      .then((profile) => setPackages(profile.packages))
      .catch(() => setError("Failed to load your datasets"))
      .finally(() => setLoading(false));
  }, [token, router]);

  async function handleUnpublish(id: string, version: string) {
    if (!token) return;
    if (!confirm(`Unpublish ${id}:${version}?`)) return;
    setRemoving(`${id}@${version}`);
    try {
      await unpublishPackage(id, version, token);
      setPackages((prev) => prev.filter((p) => !(p.id === id && p.version === version)));
    } catch {
      alert("Failed to unpublish. Check your connection and try again.");
    } finally {
      setRemoving(null);
    }
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-10">
        <Skeleton className="h-8 w-40 mb-2" />
        <Skeleton className="h-4 w-24 mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-40 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p style={{ color: "var(--color-error)" }}>{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--color-text)" }}>
            My datasets
          </h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--color-text-subtle)" }}>
            {packages.length} dataset{packages.length !== 1 ? "s" : ""} published
          </p>
        </div>
        {username && (
          <Link
            href={`/${username}`}
            className="text-sm hover:underline"
            style={{ color: "var(--color-accent)" }}
          >
            Public profile →
          </Link>
        )}
      </div>

      {/* Publish instructions */}
      <div
        className="rounded-lg overflow-hidden mb-8"
        style={{ border: "1px solid var(--color-border)" }}
      >
        <div
          className="px-4 py-2"
          style={{
            backgroundColor: "var(--color-surface-raised)",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <span
            className="text-xs font-semibold uppercase tracking-wide"
            style={{ color: "var(--color-text-muted)" }}
          >
            Publish a new dataset
          </span>
        </div>
        <div
          className="px-4 py-3 space-y-1.5 font-mono text-xs"
          style={{
            backgroundColor: "var(--color-terminal-bg)",
            color: "var(--color-terminal-text)",
          }}
        >
          <p>
            <span style={{ color: "var(--color-terminal-accent)" }} className="select-none">$ </span>
            datum add https://example.com/data.csv --id {username ?? "you"}/namespace/dataset --title &quot;My Data&quot;
          </p>
          <p>
            <span style={{ color: "var(--color-terminal-accent)" }} className="select-none">$ </span>
            datum login https://datumhub.org
          </p>
          <p>
            <span style={{ color: "var(--color-terminal-accent)" }} className="select-none">$ </span>
            datum publish --registry https://datumhub.org
          </p>
        </div>
      </div>

      {/* Dataset grid or empty state */}
      {packages.length === 0 ? (
        <div
          className="text-center py-16 rounded-xl"
          style={{
            border: "2px dashed var(--color-border)",
            color: "var(--color-text-subtle)",
          }}
        >
          <p className="text-base font-medium mb-2">No datasets yet</p>
          <p className="text-sm">Follow the steps above to publish your first dataset.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {packages.map((pkg) => {
            const [pub, ns, ds] = pkg.id.split("/");
            const key = `${pkg.id}@${pkg.version}`;
            return (
              <div key={key} className="relative group">
                <div
                  className="rounded-lg p-4 transition-all"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <Link
                      href={`/${pub}/${ns}/${ds}`}
                      className="font-semibold text-sm leading-snug hover:underline"
                      style={{ color: "var(--color-text)" }}
                    >
                      {pkg.title}
                    </Link>
                    <span
                      className="text-xs font-mono shrink-0"
                      style={{ color: "var(--color-text-subtle)" }}
                    >
                      {fmtVersion(pkg.version)}
                    </span>
                  </div>
                  <p className="font-mono text-xs truncate" style={{ color: "var(--color-text-subtle)" }}>
                    {pkg.id}
                  </p>
                </div>
                <button
                  onClick={() => handleUnpublish(pkg.id, pkg.version)}
                  disabled={removing === key}
                  className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity text-xs px-2 py-0.5 rounded disabled:opacity-40 cursor-pointer"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    border: "1px solid rgba(235,87,87,0.3)",
                    color: "var(--color-error)",
                  }}
                >
                  {removing === key ? "Removing…" : "Remove"}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
