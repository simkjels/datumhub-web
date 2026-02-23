import type { Package, PackageList, PackageVersionList, UserProfile, PublisherProfile, NamespaceData, SiteStats } from "@/lib/types";

const API = process.env.NEXT_PUBLIC_API_URL ?? "https://datumhub.org";

async function apiFetch<T>(path: string, opts?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    ...opts,
    headers: { "Content-Type": "application/json", ...opts?.headers },
  });
  if (!res.ok) {
    const detail = await res.json().then((j) => j.detail ?? res.statusText).catch(() => res.statusText);
    throw Object.assign(new Error(detail), { status: res.status });
  }
  return res.json();
}

// ---------------------------------------------------------------------------
// Packages
// ---------------------------------------------------------------------------

export function listPackages(q = "", limit = 20, offset = 0, tag = ""): Promise<PackageList> {
  const p = new URLSearchParams({ limit: String(limit), offset: String(offset) });
  if (q) p.set("q", q);
  if (tag) p.set("tag", tag);
  return apiFetch<PackageList>(`/api/v1/packages?${p}`, { cache: "no-store" });
}

export function listByTag(tag: string, limit = 18, offset = 0): Promise<PackageList> {
  return listPackages("", limit, offset, tag);
}

export function getPublisher(publisher: string): Promise<PublisherProfile> {
  return apiFetch<PublisherProfile>(`/api/v1/publishers/${publisher}`, { cache: "no-store" });
}

export function getNamespace(publisher: string, namespace: string): Promise<NamespaceData> {
  return apiFetch<NamespaceData>(`/api/v1/publishers/${publisher}/namespaces/${namespace}`, { cache: "no-store" });
}

export function getStats(): Promise<SiteStats> {
  return apiFetch<SiteStats>("/api/v1/stats", { next: { revalidate: 300 } });
}

export function getPackageVersions(
  publisher: string,
  namespace: string,
  dataset: string
): Promise<PackageVersionList> {
  return apiFetch<PackageVersionList>(
    `/api/v1/packages/${publisher}/${namespace}/${dataset}`,
    { cache: "no-store" }
  );
}

export function getPackage(id: string, version: string): Promise<Package> {
  return apiFetch<Package>(`/api/v1/packages/${id}/${version}`, { cache: "no-store" });
}

export async function publishPackage(
  pkg: Record<string, unknown>,
  token: string,
  force = false
): Promise<Package> {
  return apiFetch<Package>(`/api/v1/packages${force ? "?force=true" : ""}`, {
    method: "POST",
    body: JSON.stringify(pkg),
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function unpublishPackage(id: string, version: string, token: string): Promise<void> {
  await fetch(`${API}/api/v1/packages/${id}/${version}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

// ---------------------------------------------------------------------------
// Users
// ---------------------------------------------------------------------------

export function getUserProfile(username: string): Promise<UserProfile> {
  return apiFetch<UserProfile>(`/api/v1/users/${username}`, { cache: "no-store" });
}

export function getMe(token: string): Promise<UserProfile> {
  return apiFetch<UserProfile>(`/api/v1/users/me`, {
    cache: "no-store",
    headers: { Authorization: `Bearer ${token}` },
  });
}

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

export async function login(username: string, password: string): Promise<string> {
  const data = await apiFetch<{ token: string }>("/api/auth/token", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
  return data.token;
}

export async function register(username: string, password: string): Promise<void> {
  await apiFetch("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Prefix version with "v" only for numeric semver/date versions, not "latest" etc. */
export function fmtVersion(v: string): string {
  return /^\d/.test(v) ? `v${v}` : v;
}

export function fmtSize(n?: number): string {
  if (n == null) return "—";
  const units = ["B", "KB", "MB", "GB", "TB"];
  let v = n;
  for (const u of units) {
    if (v < 1024) return u === "B" ? `${v} B` : `${v.toFixed(1)} ${u}`;
    v /= 1024;
  }
  return `${v.toFixed(1)} PB`;
}
