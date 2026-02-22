"use client";

import { useState } from "react";

export default function CopySnippet({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="relative group">
      <pre className="bg-slate-900 text-slate-200 rounded-xl px-5 py-4 font-mono text-sm overflow-x-auto whitespace-pre-wrap break-all">
        <span className="text-blue-400">$ </span>
        {text}
      </pre>
      <button
        onClick={copy}
        className="absolute top-3 right-3 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  );
}
