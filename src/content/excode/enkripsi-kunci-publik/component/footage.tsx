import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kunci-publik.png";
import photo2 from "../assets/photos/rsa-1977.png";
import photo3 from "../assets/photos/browser-dan-email-aman.png";
import photo4 from "../assets/photos/pasangan-kunci-matematis.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kunciPublik": {
    photo: { src: assetUrl(photo1), credit: "en.m.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KUNCI PUBLIK",
    note: "Kunci terbuka yang dipakai siapa pun untuk mengenkripsi pesan ke pemiliknya.",
    ready: true,
  },
  "rsa1977": {
    photo: { src: assetUrl(photo2), credit: "www.simplilearn.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · RSA 1977",
    note: "Sistem kunci publik pertama yang dipublikasikan Rivest, Shamir, dan Adleman.",
    ready: true,
  },
  "browserDanEmailAman": {
    photo: { src: assetUrl(photo3), credit: "en.wikipedia.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · BROWSER DAN EMAIL AMAN",
    note: "Tempat kriptografi kunci publik bekerja setiap hari tanpa terlihat.",
    ready: true,
  },
  "pasanganKunciMatematis": {
    photo: { src: assetUrl(photo4), credit: "www.twilio.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PASANGAN KUNCI MATEMATIS",
    note: "Hubungan satu arah antara kunci publik untuk enkripsi dan kunci privat untuk dekripsi.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kunciPublik",
  "bab-1": "rsa1977",
  "bab-2": "browserDanEmailAman",
  "bab-3": "pasanganKunciMatematis",
  "bab-4": "kunciPublik",
  "vonis": "rsa1977",
  "sesudahnya": "browserDanEmailAman"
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
