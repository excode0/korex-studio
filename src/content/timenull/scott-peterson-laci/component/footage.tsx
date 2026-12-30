import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/scott-lee-peterson.jpg";
import photo2 from "../assets/photos/laci-peterson.jpg";
import photo3 from "../assets/photos/modesto-dan-teluk-san-francisco.jpg";
import photo4 from "../assets/photos/vonis-2004-dan-pembatalan-mati-2020.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "scottLeePeterson": {
    photo: { src: assetUrl(photo1), credit: "www.oxygen.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SCOTT LEE PETERSON",
    note: "Terpidana pembunuhan istri hamilnya Laci dan anaknya Conner yang menjalani seumur hidup tanpa bebas California.",
    ready: true,
  },
  "laciPeterson": {
    photo: { src: assetUrl(photo2), credit: "www.inkl.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LACI PETERSON",
    note: "Istri hamil delapan bulan korban pembunuhan Scott Peterson di Modesto pada malam Natal 2002 yang menjadi dakwaan vonis utamanya.",
    ready: true,
  },
  "modestoDanTelukSanFrancisco": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MODESTO DAN TELUK SAN FRANCISCO",
    note: "Kota asal dan perairan tempat jasad Laci dan Conner Peterson ditemukan pada April 2003 setelah berbulan-bulan hilang.",
    ready: true,
  },
  "vonis2004DanPembatalanMati2020": {
    photo: { src: assetUrl(photo4), credit: "www.nbcbayarea.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS 2004 DAN PEMBATALAN MATI 2020",
    note: "Putusan pengadilan California yang menegakkan vonis bersalah Peterson sambil membatalkan hukuman matinya pada 2020.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "scottLeePeterson",
  "bab-1": "laciPeterson",
  "bab-2": "modestoDanTelukSanFrancisco",
  "bab-3": "vonis2004DanPembatalanMati2020",
  "bab-4": "scottLeePeterson",
  "vonis": "laciPeterson",
  "sesudahnya": "modestoDanTelukSanFrancisco"
};

export function pickFootage(_c: CaseSeed, chapter: Chapter, salt = 0, chapterId?: string): FootagePick {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  for (const cue of chapter.cues ?? []) {
    const want = norm(cue.asset.label);
    if (!want) continue;
    for (const v of Object.values(PHOTOS)) {
      const lab = norm(v.label.replace(/^(TOKOH|ARSIP)\s*·\s*/, ""));
      if (lab && (lab === want || lab.includes(want) || want.includes(lab))) return v;
    }
  }
  const key = chapterId ?? chapter.id;
  const mapped = BY_CHAPTER[key];
  if (mapped) return PHOTOS[mapped];
  const keys = Object.keys(PHOTOS) as Array<keyof typeof PHOTOS>;
  return PHOTOS[keys[Math.abs(salt) % keys.length]];
}

export function Footage({ c, chapter, chapterId, salt = 0, ...rest }: FootageProps) {
  const pick = pickFootage(c, chapter, salt, chapterId);
  return <TNFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      filename={`src/content/timenull/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
