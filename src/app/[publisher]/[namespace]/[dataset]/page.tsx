import { notFound } from "next/navigation";
import Link from "next/link";
import { getPackageVersions, fmtVersion } from "@/lib/api";
import SourcesTable from "@/components/SourcesTable";
import CopySnippet from "@/components/CopySnippet";
import type { Metadata } from "next";

type Params = { publisher: string; namespace: string; dataset: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { publisher, namespace, dataset } = await params;
  try {
    const { versions } = await getPackageVersions(publisher, namespace, dataset);
    const pkg = versions[0];
    return { title: `${pkg.title} — DatumHub`, description: pkg.description };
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
  const pkg = versions[0]; // latest

  const pullCmd = `datum pull ${id}:${pkg.version} --registry https://datumhub.org`;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      {/* Back */}
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-blue-600 transition-colors mb-6">
        ← Browse all datasets
      </Link>

      {/* Header */}
      <div className="mb-8">
        <p className="font-mono text-sm text-blue-600 mb-2">{id}</p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 mb-3 leading-snug">
          {pkg.title}
        </h1>
        {pkg.description && (
          <p className="text-slate-600 leading-relaxed mb-4">{pkg.description}</p>
        )}

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500 mb-4">
          <span>
            <span className="font-medium text-slate-700">Publisher </span>
            {pkg.publisher.url ? (
              <a href={pkg.publisher.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                {pkg.publisher.name}
              </a>
            ) : (
              <Link href={`/users/${pkg.owner}`} className="text-blue-600 hover:underline">
                {pkg.publisher.name}
              </Link>
            )}
          </span>
          <span>
            <span className="font-medium text-slate-700">Version </span>{fmtVersion(pkg.version)}
          </span>
          {pkg.license && (
            <span>
              <span className="font-medium text-slate-700">License </span>{pkg.license}
            </span>
          )}
          <span>
            <span className="font-medium text-slate-700">Published by </span>
            <Link href={`/users/${pkg.owner}`} className="text-blue-600 hover:underline">
              {pkg.owner}
            </Link>
          </span>
          <span>
            <span className="font-medium text-slate-700">Updated </span>
            {pkg.published_at.slice(0, 10)}
          </span>
        </div>

        {pkg.tags && pkg.tags.length > 0 && (
          <div className="flex gap-1.5 flex-wrap">
            {pkg.tags.map((tag) => (
              <Link
                key={tag}
                href={`/?q=${encodeURIComponent(tag)}`}
                className="inline-block bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-0.5 rounded-full border border-blue-100 hover:bg-blue-100 transition-colors"
              >
                {tag}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Download */}
      <section className="mb-8">
        <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-3">
          Download with datum CLI
        </h2>
        <CopySnippet text={pullCmd} />
        <p className="text-xs text-slate-400 mt-2">
          Files land in <code className="bg-slate-100 px-1 rounded">./{ dataset}/</code> ·{" "}
          <a href="https://github.com/simkjels/datum" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
            Install datum CLI
          </a>
        </p>
      </section>

      {/* Sources */}
      <section className="mb-8">
        <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-3">
          Data sources ({pkg.sources.length})
        </h2>
        <SourcesTable sources={pkg.sources} />
      </section>

      {/* Version history */}
      {versions.length > 1 && (
        <section>
          <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-3">
            Version history
          </h2>
          <div className="flex flex-wrap gap-2">
            {versions.map((v, i) => (
              <span
                key={v.version}
                className={`font-mono text-sm px-3 py-1 rounded-lg border ${
                  i === 0
                    ? "bg-blue-50 text-blue-700 border-blue-200 font-semibold"
                    : "bg-white text-slate-600 border-slate-200"
                }`}
              >
                {fmtVersion(v.version)}
                {i === 0 && <span className="text-[0.65rem] ml-1.5 font-normal opacity-70">latest</span>}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
