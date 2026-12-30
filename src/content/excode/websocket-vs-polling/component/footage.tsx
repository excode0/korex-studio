import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/klien-polling.png";
import photo2 from "../assets/photos/koneksi-websocket.png";
import photo3 from "../assets/photos/browser-dan-server-web.png";
import photo4 from "../assets/photos/rfc-6455.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "klienPolling": {
    photo: { src: assetUrl(photo1), credit: "www.geeksforgeeks.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KLIEN POLLING",
    note: "Aplikasi yang bertanya berulang secara berkala apakah ada data baru di server.",
    ready: true,
  },
  "koneksiWebsocket": {
    photo: { src: assetUrl(photo2), credit: "apidog.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KONEKSI WEBSOCKET",
    note: "Satu saluran TCP persisten dua arah antara klien dan server yang dijaga tetap hidup.",
    ready: true,
  },
  "browserDanServerWeb": {
    photo: { src: assetUrl(photo3), credit: "yapro.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · BROWSER DAN SERVER WEB",
    note: "Dua ujung tempat polling dan WebSocket bersaing menjadi cara mendengar kabar terbaru.",
    ready: true,
  },
  "rfc6455": {
    photo: { src: assetUrl(photo4), credit: "sapabapcentral.blogspot.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RFC 6455",
    note: "Dokumen standar protokol WebSocket yang diterbitkan IETF pada 2011.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "klienPolling",
  "bab-1": "koneksiWebsocket",
  "bab-2": "browserDanServerWeb",
  "bab-3": "rfc6455",
  "bab-4": "klienPolling",
  "vonis": "koneksiWebsocket",
  "sesudahnya": "browserDanServerWeb"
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
