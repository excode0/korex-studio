import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/rahang-melengkung-lumba-lumba.jpg";
import photo2 from "../assets/photos/senyum-manusia-emosi.jpg";
import photo3 from "../assets/photos/perairan-dan-penangkaran-lumba.jpg";
import photo4 from "../assets/photos/anatomi-rahang-lumba-lumba.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "rahangMelengkungLumbaLumba": {
    photo: { src: assetUrl(photo1), credit: "www.nps.gov", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · RAHANG MELENGKUNG LUMBA-LUMBA",
    note: "Struktur rahang permanen lumba-lumba yang sudut bibirnya melengkung ke atas memberi kesan selalu tersenyum.",
    ready: true,
  },
  "senyumManusiaEmosi": {
    photo: { src: assetUrl(photo2), credit: "www.freepik.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SENYUM MANUSIA EMOSI",
    note: "Ekspresi wajah manusia yang berubah sesuai emosi sesaat pembawanya dan sering disamakan publik dengan lumba-lumba.",
    ready: true,
  },
  "perairanDanPenangkaranLumba": {
    photo: { src: assetUrl(photo3), credit: "greenglobaltravel.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PERAIRAN DAN PENANGKARAN LUMBA",
    note: "Tempat senyum palsu lumba-lumba paling sering disalahartikan manusia sebagai kebahagiaan abadi hewan itu.",
    ready: true,
  },
  "anatomiRahangLumbaLumba": {
    photo: { src: assetUrl(photo4), credit: "egelsky.artstation.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · ANATOMI RAHANG LUMBA-LUMBA",
    note: "Studi struktur tengkorak dan otot rahang yang membuktikan lengkungan permanen sudut bibir lumba-lumba.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "rahangMelengkungLumbaLumba",
  "bab-1": "senyumManusiaEmosi",
  "bab-2": "perairanDanPenangkaranLumba",
  "bab-3": "anatomiRahangLumbaLumba",
  "bab-4": "rahangMelengkungLumbaLumba",
  "vonis": "senyumManusiaEmosi",
  "sesudahnya": "perairanDanPenangkaranLumba"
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
