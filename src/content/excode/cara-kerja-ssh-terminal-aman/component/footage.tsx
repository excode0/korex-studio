import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/kunci-host-server.png";
import photo2 from "../assets/photos/kunci-sesi-ssh.png";
import photo3 from "../assets/photos/terminal-jarak-jauh.png";
import photo4 from "../assets/photos/verifikasi-host-key.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "kunciHostServer": {
    photo: { src: assetUrl(photo1), credit: "blog.sucuri.net", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KUNCI HOST SERVER",
    note: "Kunci publik server yang diverifikasi klien pada awal sesi SSH.",
    ready: true,
  },
  "kunciSesiSsh": {
    photo: { src: assetUrl(photo2), credit: "www.securitylab.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KUNCI SESI SSH",
    note: "Kunci simetris sekali pakai hasil pertukaran awal untuk enkripsi sesi.",
    ready: true,
  },
  "terminalJarakJauh": {
    photo: { src: assetUrl(photo3), credit: "blog.sucuri.net", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · TERMINAL JARAK JAUH",
    note: "Sesi interaksi administrasi yang diamankan SSH dari ujung ke ujung.",
    ready: true,
  },
  "verifikasiHostKey": {
    photo: { src: assetUrl(photo4), credit: "helenix.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · VERIFIKASI HOST KEY",
    note: "Pemeriksaan sidik kunci host server oleh klien sebelum sesi berjalan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "kunciHostServer",
  "bab-1": "kunciSesiSsh",
  "bab-2": "terminalJarakJauh",
  "bab-3": "verifikasiHostKey",
  "bab-4": "kunciHostServer",
  "vonis": "kunciSesiSsh",
  "sesudahnya": "terminalJarakJauh"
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
