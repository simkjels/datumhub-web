import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <p className="text-6xl font-bold text-slate-200 mb-4">404</p>
      <h1 className="text-xl font-semibold text-slate-700 mb-2">Page not found</h1>
      <p className="text-slate-400 text-sm mb-6">
        The dataset, user, or page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link href="/" className="text-sm text-blue-600 hover:underline font-medium">
        Browse the catalog →
      </Link>
    </div>
  );
}
