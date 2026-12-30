import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/jam-atom-strata-1.png";
import photo2 from "../assets/photos/perangkat-pengguna.png";
import photo3 from "../assets/photos/internet-global.jpg";
import photo4 from "../assets/photos/strata-ntp.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "jamAtomStrata1": {
    photo: { src: assetUrl(photo1), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · JAM ATOM STRATA 1",
    note: "Sumber waktu acuan paling akurat yang menjadi induk semua lapisan NTP di bawahnya.",
    ready: true,
  },
  "perangkatPengguna": {
    photo: { src: assetUrl(photo2), credit: "eureka.patsnap.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PERANGKAT PENGGUNA",
    note: "Komputer dan ponsel yang jam lokalnya dikoreksi bertahap oleh protokol NTP.",
    ready: true,
  },
  "internetGlobal": {
    photo: { src: assetUrl(photo3), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · INTERNET GLOBAL",
    note: "Jaringan tempat rantai strata waktu menyebar dari jam atom ke miliaran perangkat.",
    ready: true,
  },
  "strataNtp": {
    photo: { src: assetUrl(photo4), credit: "www.cbtnuggets.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · STRATA NTP",
    note: "Jenjang lapisan sumber waktu dari strata 1 di dekat jam atom sampai strata klien pengguna.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "jamAtomStrata1",
  "bab-1": "perangkatPengguna",
  "bab-2": "internetGlobal",
  "bab-3": "strataNtp",
  "bab-4": "jamAtomStrata1",
  "vonis": "perangkatPengguna",
  "sesudahnya": "internetGlobal"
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
