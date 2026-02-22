import { fmtSize } from "@/lib/api";
import type { Source } from "@/lib/types";

export default function SourcesTable({ sources }: { sources: Source[] }) {
  return (
    <div className="rounded-xl border border-slate-200 overflow-hidden overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">
              URL
            </th>
            <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">
              Format
            </th>
            <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">
              Size
            </th>
            <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wide px-4 py-3">
              Checksum
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {sources.map((src, i) => (
            <tr key={i} className="bg-white hover:bg-slate-50 transition-colors">
              <td className="px-4 py-3 max-w-xs">
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-blue-600 hover:underline break-all"
                >
                  {src.url}
                </a>
              </td>
              <td className="px-4 py-3">
                <span className="inline-block bg-blue-50 text-blue-700 text-xs font-medium px-2 py-0.5 rounded-full border border-blue-100">
                  {src.format}
                </span>
              </td>
              <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{fmtSize(src.size)}</td>
              <td className="px-4 py-3 max-w-[220px]">
                {src.checksum ? (
                  <span className="font-mono text-[0.6875rem] text-slate-400 break-all">
                    {src.checksum}
                  </span>
                ) : (
                  <span className="text-slate-300">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
