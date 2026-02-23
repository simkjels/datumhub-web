"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useTransition } from "react";

function SearchIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 10.5L13.5 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function SearchBar({ defaultValue = "" }: { defaultValue?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = inputRef.current?.value.trim() ?? "";
    const params = new URLSearchParams(searchParams.toString());
    if (q) {
      params.set("q", q);
    } else {
      params.delete("q");
    }
    params.delete("offset");
    startTransition(() => router.push(`/?${params}`));
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 w-full max-w-sm mx-auto">
      <div className="relative flex-1">
        <span
          className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ color: "var(--color-text-subtle)" }}
        >
          <SearchIcon />
        </span>
        <input
          ref={inputRef}
          defaultValue={defaultValue}
          type="text"
          placeholder="Search datasets…"
          autoFocus={!!defaultValue}
          className="w-full pl-8 pr-3 py-2 rounded-lg text-sm outline-none transition-all"
          style={{
            backgroundColor: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            color: "var(--color-text)",
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "var(--color-accent)")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "var(--color-border)")}
        />
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-opacity cursor-pointer"
        style={{
          backgroundColor: "var(--color-accent)",
          color: "#ffffff",
          opacity: isPending ? 0.6 : 1,
        }}
      >
        {isPending ? "…" : "Search"}
      </button>
    </form>
  );
}
