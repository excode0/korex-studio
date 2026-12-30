import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/griffin-tavus.png";
import photo2 from "../assets/photos/full-duplex-video.png";
import photo3 from "../assets/photos/panggilan-video-satu-menit.jpg";
import photo4 from "../assets/photos/48-peserta-tertipu.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "griffinTavus": {
    photo: { src: assetUrl(photo1), credit: "tavus.mintlify.app", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · GRIFFIN (TAVUS)",
    note: "Model video interaktif full-duplex yang diklaim lolos uji video Turing pada 2026.",
    ready: true,
  },
  "fullDuplexVideo": {
    photo: { src: assetUrl(photo2), credit: "www.everythingrf.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · FULL-DUPLEX VIDEO",
    note: "Kemampuan mendengar, berbicara, dan merespons video secara bersamaan.",
    ready: true,
  },
  "panggilanVideoSatuMenit": {
    photo: { src: assetUrl(photo3), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PANGGILAN VIDEO SATU MENIT",
    note: "Setting uji tempat peserta menilai lawan bicaranya manusia atau AI.",
    ready: true,
  },
  "48PesertaTertipu": {
    photo: { src: assetUrl(photo4), credit: "jobs.ashbyhq.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · 48% PESERTA TERTIPU",
    note: "Hasil uji satu menit yang dilaporkan Tavus untuk Griffin.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "griffinTavus",
  "bab-1": "fullDuplexVideo",
  "bab-2": "panggilanVideoSatuMenit",
  "bab-3": "48PesertaTertipu",
  "bab-4": "griffinTavus",
  "vonis": "fullDuplexVideo",
  "sesudahnya": "panggilanVideoSatuMenit"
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
  return <EXFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      placeholder={pick.ready === false}
      filename={`src/content/excode/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
