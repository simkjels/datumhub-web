export interface Source {
  url: string
  format: string
  size?: number
  checksum?: string
}

export interface Publisher {
  name: string
  url?: string
}

export interface Package {
  id: string
  version: string
  title: string
  description?: string
  license?: string
  publisher: Publisher
  sources: Source[]
  tags?: string[]
  published_at: string
  owner: string
}

export interface PackageList {
  items: Package[]
  total: number
  limit: number
  offset: number
  has_next: boolean
  has_prev: boolean
}

export interface PackageVersionList {
  id: string
  versions: Package[]
  total: number
}

export interface UserProfile {
  username: string
  joined_at: string
  package_count: number
  packages: Package[]
}

export interface PublisherProfile {
  publisher: string
  package_count: number
  packages: Package[]
}

export interface NamespaceData {
  publisher: string
  namespace: string
  packages: Package[]
}

export interface SiteStats {
  datasets: number
  publishers: number
  sources: number
}
