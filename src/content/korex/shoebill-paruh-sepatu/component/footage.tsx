import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/shoebill-raksasa.jpg";
import photo2 from "../assets/photos/lungfish-rawa-afrika.jpg";
import photo3 from "../assets/photos/rawa-papirus-afrika.jpg";
import photo4 from "../assets/photos/observasi-shoebill-mematung.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "shoebillRaksasa": {
    photo: { src: assetUrl(photo1), credit: "www.animalsaroundtheglobe.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SHOEBILL RAKSASA",
    note: "Burung rawa Afrika berparuh sepatu hingga setinggi satu setengah meter yang berburu dengan diam mematung.",
    ready: true,
  },
  "lungfishRawaAfrika": {
    photo: { src: assetUrl(photo2), credit: "www.britannica.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · LUNGFISH RAWA AFRIKA",
    note: "Ikan paru-paru besar mangsa utama shoebill yang ditelannya utuh bersama lumpur rawa dangkal.",
    ready: true,
  },
  "rawaPapirusAfrika": {
    photo: { src: assetUrl(photo3), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RAWA PAPIRUS AFRIKA",
    note: "Lahan basah Afrika timur tengah tempat shoebill berdiri mematung berburu lungfish setiap hari.",
    ready: true,
  },
  "observasiShoebillMematung": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · OBSERVASI SHOEBILL MEMATUNG",
    note: "Dokumentasi perilaku diam mematung shoebill sebelum serangan kilat paruhnya yang dahsyat.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "shoebillRaksasa",
  "bab-1": "lungfishRawaAfrika",
  "bab-2": "rawaPapirusAfrika",
  "bab-3": "observasiShoebillMematung",
  "bab-4": "shoebillRaksasa",
  "vonis": "lungfishRawaAfrika",
  "sesudahnya": "rawaPapirusAfrika"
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
