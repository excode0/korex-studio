import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/tls-handshake.png";
import photo2 from "../assets/photos/certificate-authority.jpg";
import photo3 from "../assets/photos/port-443-vs-80.png";
import photo4 from "../assets/photos/gembok-browser.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "tlsHandshake": {
    photo: { src: assetUrl(photo1), credit: "www.cloudflare.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TLS HANDSHAKE",
    note: "Protokol jabat tangan browser–server untuk menyepakati enkripsi.",
    ready: true,
  },
  "certificateAuthority": {
    photo: { src: assetUrl(photo2), credit: "aboutssl.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · CERTIFICATE AUTHORITY",
    note: "Otoritas penerbit sertifikat yang menjamin identitas server.",
    ready: true,
  },
  "port443Vs80": {
    photo: { src: assetUrl(photo3), credit: "idea-promotion.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · PORT 443 VS 80",
    note: "Gerbang jaringan tempat HTTPS dan HTTP polos lewat.",
    ready: true,
  },
  "gembokBrowser": {
    photo: { src: assetUrl(photo4), credit: "seoslim.ru", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · GEMBOK BROWSER",
    note: "Indikator visual bahwa koneksi terenkripsi dan sertifikat valid di browser modern.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "tlsHandshake",
  "bab-1": "certificateAuthority",
  "bab-2": "port443Vs80",
  "bab-3": "gembokBrowser",
  "bab-4": "tlsHandshake",
  "vonis": "certificateAuthority",
  "sesudahnya": "port443Vs80"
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
