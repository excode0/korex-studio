import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/cookie-sesi.png";
import photo2 from "../assets/photos/rfc-6265.webp";
import photo3 from "../assets/photos/penyimpanan-browser.png";
import photo4 from "../assets/photos/header-set-cookie.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "cookieSesi": {
    photo: { src: assetUrl(photo1), credit: "startx.team", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · COOKIE SESI",
    note: "Cookie sementara yang hidup selama sesi browser dan hilang saat ditutup.",
    ready: true,
  },
  "rfc6265": {
    photo: { src: assetUrl(photo2), credit: "ru.education-wiki.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · RFC 6265",
    note: "Standar modern mekanisme cookie HTTP.",
    ready: true,
  },
  "penyimpananBrowser": {
    photo: { src: assetUrl(photo3), credit: "medium.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENYIMPANAN BROWSER",
    note: "Tempat cookie disimpan per domain dan dikirim balik otomatis.",
    ready: true,
  },
  "headerSetCookie": {
    photo: { src: assetUrl(photo4), credit: "ppt-online.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · HEADER SET-COOKIE",
    note: "Instruksi server yang menitipkan cookie ke browser pengunjung.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "cookieSesi",
  "bab-1": "rfc6265",
  "bab-2": "penyimpananBrowser",
  "bab-3": "headerSetCookie",
  "bab-4": "cookieSesi",
  "vonis": "rfc6265",
  "sesudahnya": "penyimpananBrowser"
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
