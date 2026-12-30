import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/tim-peneliti-cas12a2-2026.jpg";
import photo2 from "../assets/photos/sel-kanker-kultur.jpg";
import photo3 from "../assets/photos/laboratorium-kultur-sel.jpg";
import photo4 from "../assets/photos/publikasi-jurnal-2026.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "timPenelitiCas12a22026": {
    photo: { src: assetUrl(photo1), credit: "habr.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TIM PENELITI CAS12A2 2026",
    note: "Kelompok yang melaporkan efek pembunuhan sel kanker oleh Cas12a2 pada jurnal 2026.",
    ready: true,
  },
  "selKankerKultur": {
    photo: { src: assetUrl(photo2), credit: "lifeboat.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SEL KANKER KULTUR",
    note: "Sel kanker yang tumbuh di cawan laboratorium sebagai subjek uji enzim ini.",
    ready: true,
  },
  "laboratoriumKulturSel": {
    photo: { src: assetUrl(photo3), credit: "www.nature.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · LABORATORIUM KULTUR SEL",
    note: "Tempat pengujian efek CRISPR-Cas12a2 terhadap sel kanker tumbuh di luar tubuh.",
    ready: true,
  },
  "publikasiJurnal2026": {
    photo: { src: assetUrl(photo4), credit: "civl.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PUBLIKASI JURNAL 2026",
    note: "Laporan ilmiah efek collateral Cas12a2 terhadap sel kanker kultur.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "timPenelitiCas12a22026",
  "bab-1": "selKankerKultur",
  "bab-2": "laboratoriumKulturSel",
  "bab-3": "publikasiJurnal2026",
  "bab-4": "timPenelitiCas12a22026",
  "vonis": "selKankerKultur",
  "sesudahnya": "laboratoriumKulturSel"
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
  return <KOFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/korex/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
