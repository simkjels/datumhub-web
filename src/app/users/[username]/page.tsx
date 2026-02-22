import { notFound } from "next/navigation";
import { getUserProfile } from "@/lib/api";
import DatasetCard from "@/components/DatasetCard";
import type { Metadata } from "next";

type Params = { username: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { username } = await params;
  return { title: `${username} — DatumHub` };
}

export default async function UserProfilePage({ params }: { params: Promise<Params> }) {
  const { username } = await params;

  let profile;
  try {
    profile = await getUserProfile(username);
  } catch {
    notFound();
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Profile header */}
      <div className="flex items-center gap-5 mb-10 pb-8 border-b border-slate-200">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-blue-700 flex items-center justify-center text-white font-bold text-2xl shrink-0">
          {username[0].toUpperCase()}
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900">{username}</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            {profile.package_count} dataset{profile.package_count !== 1 ? "s" : ""} ·{" "}
            Joined {profile.joined_at.slice(0, 10)}
          </p>
        </div>
      </div>

      {/* Datasets */}
      {profile.packages.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {profile.packages.map((pkg) => (
            <DatasetCard key={`${pkg.id}@${pkg.version}`} pkg={pkg} />
          ))}
        </div>
      ) : (
        <p className="text-slate-400 text-center py-16">No datasets published yet.</p>
      )}
    </div>
  );
}
