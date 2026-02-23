import Link from "next/link";
import { Suspense } from "react";
import SearchBar from "@/components/SearchBar";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <p className="text-6xl font-bold mb-4" style={{ color: "var(--color-border)" }}>404</p>
      <h1 className="text-xl font-semibold mb-2" style={{ color: "var(--color-text)" }}>
        Page not found
      </h1>
      <p className="text-sm mb-6" style={{ color: "var(--color-text-muted)" }}>
        This page doesn&apos;t exist. Try searching the catalog.
      </p>

      <div className="w-full max-w-md mb-6">
        <Suspense>
          <SearchBar />
        </Suspense>
      </div>

      <Link
        href="/"
        className="text-sm font-medium hover:underline"
        style={{ color: "var(--color-accent)" }}
      >
        ← Back to catalog
      </Link>
    </div>
  );
}
