import { notFound } from "next/navigation";
import { getNamespace } from "@/lib/api";
import DatasetCard from "@/components/DatasetCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import type { Metadata } from "next";

type Params = { publisher: string; namespace: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { publisher, namespace } = await params;
  try {
    const data = await getNamespace(publisher, namespace);
    const description = `${data.packages.length} dataset${data.packages.length !== 1 ? "s" : ""} in ${publisher}/${namespace}`;
    return {
      title: `${publisher}/${namespace} — DatumHub`,
      description,
      openGraph: { title: `${publisher}/${namespace} — DatumHub`, description },
    };
  } catch {
    return { title: `${publisher}/${namespace} — DatumHub` };
  }
}

export default async function NamespacePage({ params }: { params: Promise<Params> }) {
  const { publisher, namespace } = await params;

  let data;
  try {
    data = await getNamespace(publisher, namespace);
  } catch {
    notFound();
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-6">
        <Breadcrumb
          crumbs={[
            { label: publisher, href: `/${publisher}` },
            { label: namespace },
          ]}
        />
      </div>

      <div className="mb-8">
        <h1 className="font-mono text-2xl font-bold mb-1" style={{ color: "var(--color-text)" }}>
          {publisher}/{namespace}
        </h1>
        <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
          {data.packages.length} dataset{data.packages.length !== 1 ? "s" : ""}
        </p>
      </div>

      {data.packages.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {data.packages.map((pkg) => (
            <DatasetCard key={`${pkg.id}@${pkg.version}`} pkg={pkg} />
          ))}
        </div>
      ) : (
        <p className="text-sm" style={{ color: "var(--color-text-subtle)" }}>
          No datasets in this namespace.
        </p>
      )}
    </div>
  );
}
