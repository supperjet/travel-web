const cdnBase = (import.meta.env.VITE_CDN_URL ?? "").trim().replace(/\/+$/, "");

// Only site-owned images are mirrored to R2. External URLs keep their origin.
export function resourceUrl(path: string) {
  return path.startsWith("/images/") ? cdnBase + path : path;
}
