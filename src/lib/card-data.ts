import type { CaseSeed } from "../content/types";
import { coverAsset } from "./cases";

/** Data kartu katalog ramping — dihitung di server (ChannelCatalog/halaman)
 *  agar komponen client katalog tidak menerima CaseSeed utuh per konten. */
export interface CardData {
  slug: string;
  title: string;
  subtitle: string;
  region: CaseSeed["region"];
  yearLabel: string;
  status: CaseSeed["status"];
  subGenre: CaseSeed["subGenre"];
  sourceCount: number;
  photoCount: number;
  coverLabel: string;
  coverImageUrl?: string;
  coverCredit?: string;
  /** Teks pencarian terpra-hitung (judul + subjudul + label cast), huruf kecil. */
  searchText: string;
}

export function toCardData(c: CaseSeed): CardData {
  const cover = coverAsset(c);
  const items = [...c.cast, ...c.places, ...c.evidence];
  return {
    slug: c.slug,
    title: c.title,
    subtitle: c.subtitle,
    region: c.region,
    yearLabel: c.yearLabel,
    status: c.status,
    subGenre: c.subGenre,
    sourceCount: c.sources.length,
    photoCount: items.filter((x) => x.imageUrl).length,
    coverLabel: cover?.label ?? c.title,
    coverImageUrl: cover?.imageUrl,
    coverCredit: cover?.credit,
    searchText: `${c.title} ${c.subtitle} ${c.cast.map((p) => p.label).join(" ")}`.toLowerCase(),
  };
}
