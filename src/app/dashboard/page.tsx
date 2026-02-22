"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getMe, unpublishPackage, fmtVersion } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { Package } from "@/lib/types";

export default function DashboardPage() {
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
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-slate-400">Loading…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My datasets</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            {packages.length} dataset{packages.length !== 1 ? "s" : ""} published
          </p>
        </div>
        <Link href={`/users/${username}`} className="text-sm text-blue-600 hover:underline">
          Public profile →
        </Link>
      </div>

      {/* Publish instructions */}
      <div className="bg-slate-900 rounded-xl p-5 mb-8 text-sm">
        <p className="text-slate-400 mb-3 text-xs font-semibold uppercase tracking-wide">Publish a new dataset</p>
        <div className="space-y-1.5 font-mono text-slate-300 text-xs">
          <p><span className="text-blue-400">$</span> datum add https://example.com/data.csv --id you/namespace/dataset --title &quot;My Data&quot; --publisher &quot;You&quot; --version 1.0.0</p>
          <p><span className="text-blue-400">$</span> datum login https://datumhub.org</p>
          <p><span className="text-blue-400">$</span> datum publish --registry https://datumhub.org</p>
        </div>
      </div>

      {/* Datasets list */}
      {packages.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <p className="text-lg font-medium mb-2">No datasets yet</p>
          <p className="text-sm">Follow the steps above to publish your first dataset.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {packages.map((pkg) => {
            const [publisher, namespace, dataset] = pkg.id.split("/");
            const key = `${pkg.id}@${pkg.version}`;
            return (
              <div key={key} className="flex items-center gap-4 bg-white border border-slate-200 rounded-xl px-5 py-4">
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/${publisher}/${namespace}/${dataset}`}
                    className="font-semibold text-slate-900 hover:text-blue-600 transition-colors text-sm"
                  >
                    {pkg.title}
                  </Link>
                  <p className="font-mono text-xs text-slate-400 mt-0.5 truncate">
                    {pkg.id} <span className="text-slate-300">·</span> {fmtVersion(pkg.version)}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    href={`/${publisher}/${namespace}/${dataset}`}
                    className="text-xs text-slate-400 hover:text-blue-600 transition-colors"
                  >
                    View
                  </Link>
                  <button
                    onClick={() => handleUnpublish(pkg.id, pkg.version)}
                    disabled={removing === key}
                    className="text-xs text-red-400 hover:text-red-600 transition-colors disabled:opacity-40 cursor-pointer"
                  >
                    {removing === key ? "Removing…" : "Unpublish"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
