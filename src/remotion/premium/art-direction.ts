import type { ArtKind, CaseSeed } from "../../content/types";
import type { TransitionBehavior } from "../../lib/director";

/**
 * ART DIRECTION KANONIK — mengikuti benchmark dossier Sambo & Angeline.
 *
 * Semua konten memakai palet, tekstur kanvas, tipografi, dan chrome yang sama.
 * Variasi visual hidup di diagram SVG khas masing-masing konten
 * (component/svg-animation.tsx), bukan di warna atau backdrop.
 */

export type BackdropKind =
  | "grid"
  | "board"
  | "contour"
  | "diagonal"
  | "ledger"
  | "scanlines"
  | "rings"
  | "halftone";

export type MotifKind =
  | "route" | "pinmap" | "bars" | "magnifier" | "waveform" | "docstack"
  | "houseplan" | "memorial" | "cipher" | "network" | "ledgerflow"
  | "evidenceboard" | "scales" | "contour" | "countdown" | "timeline";

export type SceneVariant = "photo" | "document" | "timeline" | "hero" | "split";

export interface ArtDirection {
  id: string;
  label: string;
  ink: string;
  inkDeep: string;
  panel: string;
  ivory: string;
  paper: string;
  paperInk: string;
  /** Emas Sambo/Angeline: chrome, garis, motif utama. */
  accent: string;
  /** Teal Sambo: node/data sekunder pada diagram. */
  accent2: string;
  /** Crimson Sambo/Angeline: aksen peringatan, stempel, motif sekunder. */
  danger: string;
  muted: string;
  backdrop: BackdropKind;
  heroMotifs: MotifKind[];
  transition: TransitionBehavior;
  camera: "static" | "slow-push" | "pan";
  zoomTo: number;
  headline: "serif" | "display";
}

const BENCHMARK: Omit<ArtDirection, "id" | "label"> = {
  ink: "#0A0D12",
  inkDeep: "#06080C",
  panel: "#121821",
  ivory: "#F4F0E8",
  paper: "#E8E1D2",
  paperInk: "#1A1712",
  accent: "#D9B44A",
  accent2: "#48B9A7",
  danger: "#D83B4B",
  muted: "#8993A3",
  backdrop: "grid",
  heroMotifs: ["evidenceboard", "docstack", "route", "magnifier"],
  transition: "dip-to-black",
  camera: "slow-push",
  zoomTo: 1.06,
  headline: "serif",
};

/**
 * ENGINE ONLY — tidak tahu identitas channel.
 * Palet & karakter visual tiap channel didefinisikan di
 * src/content/{channel}/theme.ts lalu dikomposisikan lewat composeArtDirection().
 */
export type ArtTheme = Partial<Omit<ArtDirection, "id" | "label">>;

export function composeArtDirection(
  c: Pick<CaseSeed, "slug" | "subGenre" | "channel">,
  theme: ArtTheme,
  label: string,
): ArtDirection {
  const channel = c.channel ?? "default";
  return { ...BENCHMARK, ...theme, id: `${channel}-${c.slug}`, label };
}

/** Stempel penutup yang jujur terhadap status hukum kasus. */
export function verdictStamp(c: Pick<CaseSeed, "status">): string {
  if (c.status === "belum-terpecahkan") return "BELUM TERUNGKAP";
  if (c.status === "berjalan") return "MASIH BERPROSES";
  return "PUTUSAN";
}

/** Hash deterministik FNV-1a — pemilihan varian stabil antar-render. */
export function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h >>> 0);
}

const ART_AFFINITY: Partial<Record<ArtKind, SceneVariant[]>> = {
  map: ["hero", "split", "photo"],
  city: ["hero", "photo", "split"],
  street: ["hero", "photo", "split"],
  evidence: ["hero", "split", "document"],
  press: ["hero", "photo", "document"],
  court: ["document", "hero", "timeline"],
  prison: ["document", "hero", "photo"],
  archive: ["document", "timeline", "hero"],
  "victim-tribute": ["hero", "photo", "timeline"],
  "house-night": ["split", "hero", "photo"],
};

/**
 * Override layout per konten. Kasus dengan diagram editorial kaya memakai
 * hero agar ilustrasi tampil besar dan terbaca, bukan diperkecil di panel sempit.
 */
const VARIANT_OVERRIDES: Record<string, Record<string, SceneVariant>> = {
  "timah-harvey-moeis": { "*": "hero" },
  "duta-palma-surya-darmadi": { "*": "hero" },
  "bts-4g-johnny-plate": { "*": "hero" },
  "great-blue-hole": { "*": "hero" },
  "pohon-tertua-dunia": { "*": "hero" },
  "danau-baikal": { "*": "hero" },
  "qr-code": { "*": "hero" },
  "gps-jam-angkasa": { "*": "hero" },
  "cara-kerja-cd": { "*": "hero" },
};

/**
 * Pilih layout bab — sadar semantik `art`, ter-seed per slug+bab, dan
 * anti-monoton: tidak pernah sama dengan bab sebelumnya. Menggantikan
 * rotasi buta `i % 3` yang membuat bab-1 selalu identik di semua konten.
 */
export function pickVariant(
  c: Pick<CaseSeed, "slug" | "subGenre">,
  chapter: { id: string; art: ArtKind },
  prev?: SceneVariant,
): SceneVariant {
  const pinned = VARIANT_OVERRIDES[c.slug]?.[chapter.id] ?? VARIANT_OVERRIDES[c.slug]?.["*"];
  if (pinned) return pinned;
  const affinity = ART_AFFINITY[chapter.art] ?? ["photo", "document", "timeline", "hero", "split"];
  const pool: SceneVariant[] = [...affinity, "photo", "document", "timeline", "hero", "split"];
  const h = hashSeed(`${c.slug}:${chapter.id}:${chapter.art}`);
  let pick = pool[h % pool.length];
  if (pick === prev) pick = pool[(h + 1) % pool.length];
  if (pick === prev) pick = pool[(h + 2) % pool.length];
  return pick;
}

/** Motif hero untuk bab ini: paket profil, diprioritaskan yang sejalan dengan `art`. */
export function pickHeroMotif(
  dir: ArtDirection,
  c: Pick<CaseSeed, "slug">,
  chapter: { id: string; art: ArtKind },
): MotifKind {
  const artDefault: Partial<Record<ArtKind, MotifKind>> = {
    map: "route", city: "pinmap", street: "route", evidence: "evidenceboard",
    press: "waveform", court: "scales", prison: "bars", archive: "docstack",
    "victim-tribute": "memorial", "house-night": "houseplan",
  };
  const preferred = artDefault[chapter.art];
  const candidates: MotifKind[] = [];
  if (preferred && dir.heroMotifs.includes(preferred)) candidates.push(preferred);
  for (const m of dir.heroMotifs) if (!candidates.includes(m)) candidates.push(m);
  if (preferred && !candidates.includes(preferred) && hashSeed(`${c.slug}:${chapter.id}`) % 3 === 0) {
    candidates.unshift(preferred);
  }
  const h = hashSeed(`${c.slug}:${chapter.id}:${dir.id}`);
  return candidates[h % Math.max(1, candidates.length)];
}
