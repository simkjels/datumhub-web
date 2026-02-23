"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { ThemeToggle } from "./ThemeToggle";

export default function NavBar() {
  const { username, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <header
      className="sticky top-0 z-10 border-b backdrop-blur-md"
      style={{
        backgroundColor: "var(--color-surface-alpha)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-12 flex items-center gap-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 shrink-0 mr-2"
          style={{ color: "var(--color-text)" }}
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
            <path
              d="M10 2L17.32 6.5V15.5L10 20L2.68 15.5V6.5L10 2Z"
              fill="var(--color-accent)"
              fillOpacity="0.15"
              stroke="var(--color-accent)"
              strokeWidth="1.5"
            />
            <path d="M10 6L14.33 8.5V13.5L10 16L5.67 13.5V8.5L10 6Z" fill="var(--color-accent)" />
          </svg>
          <span
            className="font-semibold text-sm tracking-tight"
            style={{ letterSpacing: "-0.02em" }}
          >
            datumhub
          </span>
        </Link>

        {/* Center nav */}
        <nav className="hidden sm:flex items-center gap-4 flex-1">
          <NavLink href="/" label="Catalog" pathname={pathname} />
          <NavLink href="https://github.com/simkjels/datum" label="CLI" pathname={pathname} external />
          <NavLink href="https://datumhub.org/docs" label="Docs" pathname={pathname} external />
        </nav>

        {/* Right: auth + theme */}
        <div className="flex items-center gap-2 ml-auto">
          {username ? (
            <>
              <Link
                href="/me"
                className="text-xs font-mono px-2 py-1 rounded transition-colors"
                style={{
                  color: pathname === "/me" ? "var(--color-text)" : "var(--color-text-muted)",
                  backgroundColor: pathname === "/me" ? "var(--color-surface-raised)" : undefined,
                }}
              >
                {username}
              </Link>
              <button
                onClick={handleLogout}
                className="text-xs transition-colors cursor-pointer"
                style={{ color: "var(--color-text-subtle)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-text-muted)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text-subtle)")}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-xs transition-colors px-2 py-1"
                style={{ color: "var(--color-text-muted)" }}
                onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = "var(--color-text)"}
                onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = "var(--color-text-muted)"}
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="text-xs px-3 py-1.5 rounded-md font-medium transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: "var(--color-text)",
                  color: "var(--color-bg)",
                }}
              >
                Get started
              </Link>
            </>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

function NavLink({
  href,
  label,
  pathname,
  external,
}: {
  href: string;
  label: string;
  pathname: string;
  external?: boolean;
}) {
  const active = pathname === href;
  const style: React.CSSProperties = {
    color: active ? "var(--color-text)" : "var(--color-text-muted)",
    fontWeight: active ? 500 : undefined,
  };
  const cls = "text-sm transition-colors hover:opacity-80";

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} style={style}>
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} style={style}>
      {label}
    </Link>
  );
}
