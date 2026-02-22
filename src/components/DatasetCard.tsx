import Link from "next/link";
import { fmtVersion } from "@/lib/api";
import type { Package } from "@/lib/types";

export default function DatasetCard({ pkg }: { pkg: Package }) {
  const [publisher, namespace, dataset] = pkg.id.split("/");
  const href = `/${publisher}/${namespace}/${dataset}`;

  return (
    <Link
      href={href}
      className="group block bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150"
    >
      <p className="font-mono text-xs text-blue-600 mb-1.5 truncate">{pkg.id}</p>
      <h3 className="font-semibold text-slate-900 text-[0.9375rem] mb-1 leading-snug group-hover:text-blue-700 transition-colors">
        {pkg.title}
      </h3>
      {pkg.description && (
        <p className="text-sm text-slate-500 mb-3 line-clamp-2 leading-relaxed">
          {pkg.description}
        </p>
      )}
      <div className="flex items-center gap-2 text-xs text-slate-400 flex-wrap">
        <span>{pkg.publisher.name}</span>
        <span>·</span>
        <span>{fmtVersion(pkg.version)}</span>
        <span>·</span>
        <span>
          {pkg.sources.length} source{pkg.sources.length !== 1 ? "s" : ""}
        </span>
      </div>
      {pkg.tags && pkg.tags.length > 0 && (
        <div className="flex gap-1.5 flex-wrap mt-3">
          {pkg.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="inline-block bg-blue-50 text-blue-700 text-[0.6875rem] font-medium px-2 py-0.5 rounded-full border border-blue-100"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
