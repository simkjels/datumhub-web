import { listByTag } from "@/lib/api";
import DatasetCard from "@/components/DatasetCard";
import Link from "next/link";
import type { Metadata } from "next";

type Params = { tag: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);
  return {
    title: `#${decoded} datasets — DatumHub`,
    description: `Datasets tagged with #${decoded} on DatumHub`,
  };
}

export default async function TagPage({ params }: { params: Promise<Params> }) {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);

  const { items, total } = await listByTag(decoded);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-8">
        <Link
          href="/"
          className="text-sm transition-colors mb-4 inline-block hover:underline"
          style={{ color: "var(--color-text-subtle)" }}
        >
          ← Catalog
        </Link>
        <h1 className="font-mono text-2xl font-bold mb-1" style={{ color: "var(--color-text)" }}>
          #{decoded}
        </h1>
        <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
          {total} dataset{total !== 1 ? "s" : ""}
        </p>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map((pkg) => (
            <DatasetCard key={`${pkg.id}@${pkg.version}`} pkg={pkg} />
          ))}
        </div>
      ) : (
        <div
          className="text-center py-16 rounded-xl"
          style={{
            border: "2px dashed var(--color-border)",
            color: "var(--color-text-subtle)",
          }}
        >
          <p className="text-base font-medium mb-2">No datasets with this tag</p>
          <p className="text-sm">
            Tags are added when publishing —{" "}
            <Link href="/" className="hover:underline" style={{ color: "var(--color-accent)" }}>
              browse all datasets
            </Link>
          </p>
        </div>
      )}
    </div>
  );
}
