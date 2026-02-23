import { notFound } from "next/navigation";
import Link from "next/link";
import { getPackageVersions, fmtVersion } from "@/lib/api";
import SourcesTable from "@/components/SourcesTable";
import CopySnippet from "@/components/CopySnippet";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FormatBadge } from "@/components/FormatBadge";
import type { Metadata } from "next";

type Params = { publisher: string; namespace: string; dataset: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { publisher, namespace, dataset } = await params;
  try {
    const { versions } = await getPackageVersions(publisher, namespace, dataset);
    const pkg = versions[0];
    const description = pkg.description ?? `${pkg.sources.length} data source${pkg.sources.length !== 1 ? "s" : ""}`;
    return {
      title: `${pkg.title} — DatumHub`,
      description,
      openGraph: { title: pkg.title, description, type: "article" },
    };
  } catch {
    return { title: "Dataset — DatumHub" };
  }
}

export default async function DatasetPage({ params }: { params: Promise<Params> }) {
  const { publisher, namespace, dataset } = await params;

  let result;
  try {
    result = await getPackageVersions(publisher, namespace, dataset);
  } catch {
    notFound();
  }

  const { id, versions } = result;
  const pkg = versions[0];
  const allVersions = versions.map((v) => v.version);
  const formats = [...new Set(pkg.sources.map((s) => s.format.toLowerCase()))];

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="mb-6">
        <Breadcrumb
          crumbs={[
            { label: publisher, href: `/${publisher}` },
            { label: namespace, href: `/${publisher}/${namespace}` },
            { label: dataset },
          ]}
        />
      </div>

      {/* Header */}
      <div className="mb-8">
        <h1
          className="text-2xl font-bold tracking-tight mb-3 leading-snug"
          style={{ color: "var(--color-text)" }}
        >
          {pkg.title}
        </h1>
        {pkg.description && (
          <p className="leading-relaxed mb-4" style={{ color: "var(--color-text-muted)" }}>
            {pkg.description}
          </p>
        )}

        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm mb-4" style={{ color: "var(--color-text-muted)" }}>
          <span>
            <span className="font-medium" style={{ color: "var(--color-text)" }}>Publisher </span>
            {pkg.publisher.url ? (
              <a
                href={pkg.publisher.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
                style={{ color: "var(--color-accent)" }}
              >
                {pkg.publisher.name}
              </a>
            ) : (
              <Link
                href={`/${publisher}`}
                className="hover:underline"
                style={{ color: "var(--color-accent)" }}
              >
                {pkg.publisher.name}
              </Link>
            )}
          </span>
          <span>
            <span className="font-medium" style={{ color: "var(--color-text)" }}>Version </span>
            {fmtVersion(pkg.version)}
          </span>
          <span>
            <span className="font-medium" style={{ color: "var(--color-text)" }}>Updated </span>
            {pkg.published_at.slice(0, 10)}
          </span>
          <span className="flex items-center gap-1.5">
            {formats.map((f) => <FormatBadge key={f} format={f} />)}
          </span>
          {pkg.license && (
            <span
              className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium"
              style={{
                backgroundColor: "rgba(15,123,15,0.06)",
                color: "var(--color-success)",
                border: "1px solid rgba(15,123,15,0.18)",
              }}
            >
              {pkg.license}
            </span>
          )}
        </div>

        {pkg.tags && pkg.tags.length > 0 && (
          <div className="flex gap-1.5 flex-wrap">
            {pkg.tags.map((tag) => (
              <Link
                key={tag}
                href={`/tags/${encodeURIComponent(tag)}`}
                className="inline-block text-xs font-medium px-2.5 py-0.5 rounded-full transition-colors hover:opacity-80"
                style={{
                  backgroundColor: "var(--color-accent-bg)",
                  color: "var(--color-accent-text)",
                  border: "1px solid var(--color-accent)",
                }}
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Download */}
      <section className="mb-8">
        <h2
          className="text-sm font-semibold uppercase tracking-wide mb-3"
          style={{ color: "var(--color-text)" }}
        >
          Download with datum CLI
        </h2>
        <CopySnippet id={id} version={pkg.version} allVersions={allVersions} />
        <p className="text-xs mt-2" style={{ color: "var(--color-text-subtle)" }}>
          Files land in{" "}
          <code
            className="px-1 rounded font-mono"
            style={{ backgroundColor: "var(--color-surface-raised)", color: "var(--color-text)" }}
          >
            ./{dataset}/
          </code>{" "}
          ·{" "}
          <a
            href="https://github.com/simkjels/datum"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline transition-colors"
            style={{ color: "var(--color-accent)" }}
          >
            Install datum CLI
          </a>
        </p>
      </section>

      {/* Sources */}
      <section className="mb-8">
        <h2
          className="text-sm font-semibold uppercase tracking-wide mb-3"
          style={{ color: "var(--color-text)" }}
        >
          Data sources ({pkg.sources.length})
        </h2>
        <SourcesTable sources={pkg.sources} />
      </section>

      {/* Version history */}
      {versions.length > 1 && (
        <section>
          <h2
            className="text-sm font-semibold uppercase tracking-wide mb-3"
            style={{ color: "var(--color-text)" }}
          >
            Version history
          </h2>
          <div className="flex flex-wrap gap-2">
            {versions.map((v, i) => (
              <span
                key={v.version}
                className="font-mono text-sm px-3 py-1 rounded-lg"
                style={
                  i === 0
                    ? {
                        backgroundColor: "var(--color-accent)",
                        color: "#ffffff",
                        border: "1px solid var(--color-accent)",
                        fontWeight: 600,
                      }
                    : {
                        backgroundColor: "var(--color-surface)",
                        color: "var(--color-text-muted)",
                        border: "1px solid var(--color-border)",
                      }
                }
              >
                {fmtVersion(v.version)}
                {i === 0 && (
                  <span className="text-[0.65rem] ml-1.5 font-normal opacity-80">latest</span>
                )}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
