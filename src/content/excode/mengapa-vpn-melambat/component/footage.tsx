import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/server-vpn-jauh.jpg";
import photo2 from "../assets/photos/protokol-wireguard.png";
import photo3 from "../assets/photos/jaringan-rumah-pengguna.jpg";
import photo4 from "../assets/photos/uji-kecepatan-sebelum-sesudah.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "serverVpnJauh": {
    photo: { src: assetUrl(photo1), credit: "www.mbaknol.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · SERVER VPN JAUH",
    note: "Titik putar lalu lintas yang sering berada lebih jauh daripada tujuan asli pengguna.",
    ready: true,
  },
  "protokolWireguard": {
    photo: { src: assetUrl(photo2), credit: "habr.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PROTOKOL WIREGUARD",
    note: "Protokol VPN modern ramping dengan overhead kecil dibanding protokol pendahulunya.",
    ready: true,
  },
  "jaringanRumahPengguna": {
    photo: { src: assetUrl(photo3), credit: "hackaday.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · JARINGAN RUMAH PENGGUNA",
    note: "Garis awal internet yang ikut menentukan seberapa terasa tambahan beban VPN.",
    ready: true,
  },
  "ujiKecepatanSebelumSesudah": {
    photo: { src: assetUrl(photo4), credit: "www.expressvpn.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · UJI KECEPATAN SEBELUM-SESUDAH",
    note: "Perbandingan throughput dan latensi yang menunjukkan besar perlambatan VPN pada jaringan tertentu.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "serverVpnJauh",
  "bab-1": "protokolWireguard",
  "bab-2": "jaringanRumahPengguna",
  "bab-3": "ujiKecepatanSebelumSesudah",
  "bab-4": "serverVpnJauh",
  "vonis": "protokolWireguard",
  "sesudahnya": "jaringanRumahPengguna"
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
