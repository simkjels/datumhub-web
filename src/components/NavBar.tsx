"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";

export default function NavBar() {
  const { username, logout } = useAuth();
  const router = useRouter();
  const path = usePathname();

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <nav className="bg-slate-900 text-slate-50 h-13 flex items-center px-6 gap-6 shrink-0">
      <Link href="/" className="font-bold text-[1.05rem] text-slate-50 tracking-tight mr-auto hover:no-underline">
        Datum<span className="text-blue-400">Hub</span>
      </Link>

      <Link
        href="/"
        className={`text-sm transition-colors ${path === "/" ? "text-slate-50" : "text-slate-400 hover:text-slate-200"}`}
      >
        Browse
      </Link>

      <a
        href="https://datumhub.org/docs"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-slate-400 hover:text-slate-200 transition-colors"
      >
        API
      </a>

      {username ? (
        <div className="flex items-center gap-4 ml-2">
          <Link
            href="/dashboard"
            className={`text-sm transition-colors ${path === "/dashboard" ? "text-slate-50" : "text-slate-400 hover:text-slate-200"}`}
          >
            {username}
          </Link>
          <button
            onClick={handleLogout}
            className="text-sm text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
          >
            Log out
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3 ml-2">
          <Link
            href="/login"
            className="text-sm text-slate-400 hover:text-slate-200 transition-colors"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="text-sm bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-md transition-colors font-medium"
          >
            Sign up
          </Link>
        </div>
      )}
    </nav>
  );
}
