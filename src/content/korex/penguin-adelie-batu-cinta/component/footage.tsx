import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { KOFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/penguin-adelie-pelamar.jpg";
import photo2 from "../assets/photos/batu-sarang-adelie.jpg";
import photo3 from "../assets/photos/pantai-berbatu-antarktika.jpg";
import photo4 from "../assets/photos/observasi-lamaran-adelie.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "penguinAdeliePelamar": {
    photo: { src: assetUrl(photo1), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PENGUIN ADELIE PELAMAR",
    note: "Penguin jantan Antarktika yang menghadiahkan batu kerikil halus kepada betina pilihannya sebagai lamaran kawin.",
    ready: true,
  },
  "batuSarangAdelie": {
    photo: { src: assetUrl(photo2), credit: "www.britannica.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BATU SARANG ADELIE",
    note: "Kerikil halus bahan sarang pasangan penguin Adelie yang melindungi telur dari angin dan pencuri koloni.",
    ready: true,
  },
  "pantaiBerbatuAntarktika": {
    photo: { src: assetUrl(photo3), credit: "ru.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PANTAI BERBATU ANTARKTIKA",
    note: "Pantai kerikil tempat koloni penguin Adelie berkumpul memilih pasangan dan membangun sarang batunya.",
    ready: true,
  },
  "observasiLamaranAdelie": {
    photo: { src: assetUrl(photo4), credit: "www.ifaw.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · OBSERVASI LAMARAN ADELIE",
    note: "Dokumentasi lapangan ritual pemberian batu dan pembangunan sarang penguin Adelie di Antarktika.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "penguinAdeliePelamar",
  "bab-1": "batuSarangAdelie",
  "bab-2": "pantaiBerbatuAntarktika",
  "bab-3": "observasiLamaranAdelie",
  "bab-4": "penguinAdeliePelamar",
  "vonis": "batuSarangAdelie",
  "sesudahnya": "pantaiBerbatuAntarktika"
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
