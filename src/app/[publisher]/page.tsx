import { notFound } from "next/navigation";
import Link from "next/link";
import { getPublisher } from "@/lib/api";
import DatasetCard from "@/components/DatasetCard";
import type { Metadata } from "next";
import type { Package } from "@/lib/types";

type Params = { publisher: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { publisher } = await params;
  try {
    const data = await getPublisher(publisher);
    const description = `${data.package_count} dataset${data.package_count !== 1 ? "s" : ""} published by ${publisher}`;
    return {
      title: `${publisher} — DatumHub`,
      description,
      openGraph: { title: `${publisher} — DatumHub`, description },
    };
  } catch {
    return { title: `${publisher} — DatumHub` };
  }
}

export default async function PublisherPage({ params }: { params: Promise<Params> }) {
  const { publisher } = await params;

  let data;
  try {
    data = await getPublisher(publisher);
  } catch {
    notFound();
  }

  const byNamespace = data.packages.reduce<Record<string, Package[]>>((acc, pkg) => {
    const ns = pkg.id.split("/")[1] ?? "default";
    (acc[ns] ??= []).push(pkg);
    return acc;
  }, {});

  const namespaces = Object.keys(byNamespace).sort();

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="font-mono text-2xl font-bold mb-1" style={{ color: "var(--color-text)" }}>
          {publisher}
        </h1>
        <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
          {data.package_count} dataset{data.package_count !== 1 ? "s" : ""}
        </p>
      </div>

      {namespaces.length > 1 && (
        <section className="mb-10">
          <h2
            className="text-xs font-semibold uppercase tracking-wide mb-3"
            style={{ color: "var(--color-text-muted)" }}
          >
            Namespaces
          </h2>
          <div className="flex flex-wrap gap-2">
            {namespaces.map((ns) => (
              <Link
                key={ns}
                href={`/${publisher}/${ns}`}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-mono transition-all border border-[var(--color-border)] hover:border-[var(--color-border-hover)] bg-[var(--color-surface)] text-[var(--color-text)]"
              >
                {ns}
                <span className="text-xs" style={{ color: "var(--color-text-subtle)" }}>
                  {byNamespace[ns].length}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2
          className="text-xs font-semibold uppercase tracking-wide mb-4"
          style={{ color: "var(--color-text-muted)" }}
        >
          All datasets
        </h2>
        {data.packages.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {data.packages.map((pkg) => (
              <DatasetCard key={`${pkg.id}@${pkg.version}`} pkg={pkg} />
            ))}
          </div>
        ) : (
          <p className="text-sm" style={{ color: "var(--color-text-subtle)" }}>
            No datasets published yet.
          </p>
        )}
      </section>
    </div>
  );
}
