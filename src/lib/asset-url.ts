/**
 * URL berkas aset lokal konten (diimpor dari folder assets konten).
 * Remotion bisa memberi string URL atau modul { default }; Next memberi { src }.
 */
export function assetUrl(mod: unknown): string {
  if (typeof mod === "string") return mod;
  if (!mod || typeof mod !== "object") return "";
  const m = mod as { src?: unknown; default?: unknown };
  if (typeof m.src === "string") return m.src;
  if (m.default !== undefined) return assetUrl(m.default);
  return "";
}

/**
 * true bila URL menunjuk ke sumber luar (bukan aset lokal konten).
 * URL server preview lokal Remotion (localhost) tetap dianggap aset lokal.
 */
export function isRemoteUrl(src?: string): boolean {
  if (!src) return false;
  if (!/^https?:\/\//i.test(src)) return false;
  return !/^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/i.test(src);
}
