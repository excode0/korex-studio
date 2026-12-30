import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/luka-rocco-magnotta.jpg";
import photo2 from "../assets/photos/jun-lin.jpg";
import photo3 from "../assets/photos/montreal-ke-berlin.jpg";
import photo4 from "../assets/photos/vonis-seumur-hidup-2014.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "lukaRoccoMagnotta": {
    photo: { src: assetUrl(photo1), credit: "www.rollingstone.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LUKA ROCCO MAGNOTTA",
    note: "Terpidana seumur hidup Kanada atas pembunuhan Jun Lin 2012 yang ditangkap di Berlin.",
    ready: true,
  },
  "junLin": {
    photo: { src: assetUrl(photo2), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · JUN LIN",
    note: "Mahasiswa Tiongkok 33 tahun korban pembunuhan Magnotta di Montreal pada Mei 2012.",
    ready: true,
  },
  "montrealKeBerlin": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · MONTREAL KE BERLIN",
    note: "Koridor pelarian internasional Magnotta dari apartemen Montreal hingga penangkapannya di kafe Berlin.",
    ready: true,
  },
  "vonisSeumurHidup2014": {
    photo: { src: assetUrl(photo4), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VONIS SEUMUR HIDUP 2014",
    note: "Putusan pengadilan Kanada atas pembunuhan Jun Lin oleh Magnotta.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "lukaRoccoMagnotta",
  "bab-1": "junLin",
  "bab-2": "montrealKeBerlin",
  "bab-3": "vonisSeumurHidup2014",
  "bab-4": "lukaRoccoMagnotta",
  "vonis": "junLin",
  "sesudahnya": "montrealKeBerlin"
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
