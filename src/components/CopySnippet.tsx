"use client";

import { useState } from "react";

interface Props {
  id: string;
  version: string;
  allVersions?: string[];
}

function ClipboardIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  );
}

export default function CopySnippet({ id, version, allVersions = [] }: Props) {
  const [copied, setCopied] = useState(false);
  const [selectedVersion, setSelectedVersion] = useState(version);

  const cmd = `datum pull ${id}:${selectedVersion} --registry https://datumhub.org`;

  function copy() {
    navigator.clipboard.writeText(cmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="rounded-lg overflow-hidden" style={{ border: "1px solid var(--color-border)" }}>
      {/* Header bar */}
      <div
        className="flex items-center justify-between px-3 py-1.5"
        style={{
          backgroundColor: "var(--color-surface-raised)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <span className="text-xs font-mono" style={{ color: "var(--color-text-muted)" }}>
          datum cli
        </span>
        {allVersions.length > 1 && (
          <select
            value={selectedVersion}
            onChange={(e) => setSelectedVersion(e.target.value)}
            className="text-xs font-mono bg-transparent border-none outline-none cursor-pointer"
            style={{ color: "var(--color-text-muted)" }}
          >
            {allVersions.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Code block — fixed dark bg for terminal aesthetic */}
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ backgroundColor: "var(--color-terminal-bg)" }}
      >
        <code className="text-sm font-mono break-all" style={{ color: "var(--color-terminal-text)" }}>
          <span className="select-none" style={{ color: "var(--color-terminal-accent)" }}>$ </span>
          {cmd}
        </code>
        <button
          onClick={copy}
          className="ml-4 shrink-0 transition-colors cursor-pointer"
          style={{ color: copied ? "var(--color-success)" : "var(--color-terminal-muted)" }}
        >
          {copied ? <CheckIcon /> : <ClipboardIcon />}
        </button>
      </div>
    </div>
  );
}
