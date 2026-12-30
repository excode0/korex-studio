import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/muhammad-arif-nuryanta.jpg";
import photo2 from "../assets/photos/majelis-tipikor-jakarta.jpg";
import photo3 from "../assets/photos/pengadilan-tipikor-jakarta.jpg";
import photo4 from "../assets/photos/uang-suap-rp40-miliar.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "muhammadArifNuryanta": {
    photo: { src: assetUrl(photo1), credit: "nasional.kompas.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MUHAMMAD ARIF NURYANTA",
    note: "Terdakwa suap hakim vonis lepas CPO, divonis 12,5 tahun pada Desember 2025.",
    ready: true,
  },
  "majelisTipikorJakarta": {
    photo: { src: assetUrl(photo2), credit: "www.slideshare.net", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MAJELIS TIPIKOR JAKARTA",
    note: "Majelis yang memvonis Arif Nuryanta pada 3 Desember 2025.",
    ready: true,
  },
  "pengadilanTipikorJakarta": {
    photo: { src: assetUrl(photo3), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENGADILAN TIPIKOR JAKARTA",
    note: "Lokasi pembacaan vonis 3 Desember 2025.",
    ready: true,
  },
  "uangSuapRp40Miliar": {
    photo: { src: assetUrl(photo4), credit: "m.jpnn.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · UANG SUAP RP40 MILIAR",
    note: "Total nilai suap yang didakwakan jaksa untuk vonis lepas perkara CPO.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "muhammadArifNuryanta",
  "bab-1": "majelisTipikorJakarta",
  "bab-2": "pengadilanTipikorJakarta",
  "bab-3": "uangSuapRp40Miliar",
  "bab-4": "muhammadArifNuryanta",
  "vonis": "majelisTipikorJakarta",
  "sesudahnya": "pengadilanTipikorJakarta"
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
