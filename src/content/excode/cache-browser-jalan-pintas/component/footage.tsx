import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/etag-validator.png";
import photo2 from "../assets/photos/rfc-9111.png";
import photo3 from "../assets/photos/penyimpanan-lokal-browser.webp";
import photo4 from "../assets/photos/respons-304.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "etagValidator": {
    photo: { src: assetUrl(photo1), credit: "www.keycdn.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · ETAG VALIDATOR",
    note: "Sidik jari versi respons yang dipakai browser menanyakan ‘masih sama?’ ke server.",
    ready: true,
  },
  "rfc9111": {
    photo: { src: assetUrl(photo2), credit: "kinsta.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · RFC 9111",
    note: "Spesifikasi cache HTTP modern dari IETF.",
    ready: true,
  },
  "penyimpananLokalBrowser": {
    photo: { src: assetUrl(photo3), credit: "www.geeksforgeeks.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PENYIMPANAN LOKAL BROWSER",
    note: "Tempat salinan respons web disimpan untuk dipakai ulang.",
    ready: true,
  },
  "respons304": {
    photo: { src: assetUrl(photo4), credit: "surfshark.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RESPONS 304",
    note: "Jawaban server ‘tidak berubah’ yang membuat browser memakai salinan lokalnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "etagValidator",
  "bab-1": "rfc9111",
  "bab-2": "penyimpananLokalBrowser",
  "bab-3": "respons304",
  "bab-4": "etagValidator",
  "vonis": "rfc9111",
  "sesudahnya": "penyimpananLokalBrowser"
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
