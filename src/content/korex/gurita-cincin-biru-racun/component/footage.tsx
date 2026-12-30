import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/gurita-cincin-biru-kecil.jpg";
import photo2 from "../assets/photos/tetrodotoksin-mematikan.jpg";
import photo3 from "../assets/photos/terumbu-karang-australia-pasifik.jpg";
import photo4 from "../assets/photos/toksikologi-tetrodotoksin-gurita.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "guritaCincinBiruKecil": {
    photo: { src: assetUrl(photo1), credit: "www.americanoceans.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · GURITA CINCIN BIRU KECIL",
    note: "Gurita mungil Australia seukuran bola golf bercincin biru elektrik membawa tetrodotoksin mematikan dalam air liurnya.",
    ready: true,
  },
  "tetrodotoksinMematikan": {
    photo: { src: assetUrl(photo2), credit: "au.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TETRODOTOKSIN MEMATIKAN",
    note: "Racun saraf kuat dalam gigitan gurita cincin biru yang dapat membunuh manusia dewasa dalam hitungan menitnya.",
    ready: true,
  },
  "terumbuKarangAustraliaPasifik": {
    photo: { src: assetUrl(photo3), credit: "www.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · TERUMBU KARANG AUSTRALIA PASIFIK",
    note: "Terumbu dangkal tropis tempat gurita cincin biru mungil bercincin elektriknya hidup dan berburu.",
    ready: true,
  },
  "toksikologiTetrodotoksinGurita": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · TOKSIKOLOGI TETRODOTOKSIN GURITA",
    note: "Penelitian racun gurita cincin biru yang mengukur potensi tetrodotoksinnya dibanding racun-racun mematikan lainnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "guritaCincinBiruKecil",
  "bab-1": "tetrodotoksinMematikan",
  "bab-2": "terumbuKarangAustraliaPasifik",
  "bab-3": "toksikologiTetrodotoksinGurita",
  "bab-4": "guritaCincinBiruKecil",
  "vonis": "tetrodotoksinMematikan",
  "sesudahnya": "terumbuKarangAustraliaPasifik"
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
