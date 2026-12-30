import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/tunnel-vpn.png";
import photo2 from "../assets/photos/server-vpn.png";
import photo3 from "../assets/photos/internet-publik.png";
import photo4 from "../assets/photos/ip-publik-berubah.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "tunnelVpn": {
    photo: { src: assetUrl(photo1), credit: "www.engineeringa2z.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · TUNNEL VPN",
    note: "Saluran terenkripsi antara perangkatmu dan server VPN di atas internet publik.",
    ready: true,
  },
  "serverVpn": {
    photo: { src: assetUrl(photo2), credit: "letstechiteasy.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SERVER VPN",
    note: "Perantara yang menerima lalu lintas terenkripsi dan meneruskannya ke tujuan.",
    ready: true,
  },
  "internetPublik": {
    photo: { src: assetUrl(photo3), credit: "ipwithease.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · INTERNET PUBLIK",
    note: "Medan terbuka tempat terowongan VPN menggali jalur privatnya.",
    ready: true,
  },
  "ipPublikBerubah": {
    photo: { src: assetUrl(photo4), credit: "www.my-private-network.co.uk", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · IP PUBLIK BERUBAH",
    note: "Alamat IP yang terlihat situs tujuan adalah milik server VPN, bukan milikmu.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "tunnelVpn",
  "bab-1": "serverVpn",
  "bab-2": "internetPublik",
  "bab-3": "ipPublikBerubah",
  "bab-4": "tunnelVpn",
  "vonis": "serverVpn",
  "sesudahnya": "internetPublik"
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
