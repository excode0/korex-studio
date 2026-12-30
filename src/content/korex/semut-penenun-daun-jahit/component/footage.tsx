import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/semut-penenun-oecophylla.jpg";
import photo2 from "../assets/photos/larva-sutra-penenun.jpg";
import photo3 from "../assets/photos/kanopi-asia-australia.jpg";
import photo4 from "../assets/photos/observasi-jahitan-daun-semut.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "semutPenenunOecophylla": {
    photo: { src: assetUrl(photo1), credit: "www.inaturalist.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SEMUT PENENUN OECOPHYLLA",
    note: "Semut hijau Asia-Australia penenun sarang daun dengan sutra larva sebagai alat jahit hidup koloninya.",
    ready: true,
  },
  "larvaSutraPenenun": {
    photo: { src: assetUrl(photo2), credit: "www.anura.it", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LARVA SUTRA PENENUN",
    note: "Larva semut penenun yang diperas rahang pekerja sebagai tabung lem sutra perekat tepi daun sarangnya.",
    ready: true,
  },
  "kanopiAsiaAustralia": {
    photo: { src: assetUrl(photo3), credit: "www.thewildmartin.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KANOPI ASIA AUSTRALIA",
    note: "Pohon-pohon tropis tempat koloni semut penenun membangun sarang daun jahitan raksasanya di kanopi.",
    ready: true,
  },
  "observasiJahitanDaunSemut": {
    photo: { src: assetUrl(photo4), credit: "www.entomologa.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · OBSERVASI JAHITAN DAUN SEMUT",
    note: "Dokumentasi perilaku penjahitan daun memakai larva sutra oleh koloni semut penenun Oecophylla.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "semutPenenunOecophylla",
  "bab-1": "larvaSutraPenenun",
  "bab-2": "kanopiAsiaAustralia",
  "bab-3": "observasiJahitanDaunSemut",
  "bab-4": "semutPenenunOecophylla",
  "vonis": "larvaSutraPenenun",
  "sesudahnya": "kanopiAsiaAustralia"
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
