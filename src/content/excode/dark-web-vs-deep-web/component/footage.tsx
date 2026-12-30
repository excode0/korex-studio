import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/deep-web-tak-terindeks.jpg";
import photo2 from "../assets/photos/internet-publik-berindeks.jpg";
import photo3 from "../assets/photos/jaringan-tor-anonimitas.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "deepWebTakTerindeks": {
    photo: { src: assetUrl(photo1), credit: "cyble.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · DEEP WEB TAK TERINDEKS",
    note: "Lapisan web privat berlogin seperti email dan akun bank yang mesin pencari tidak mengindeksnya.",
    ready: true,
  },
  "internetPublikBerindeks": {
    photo: { src: assetUrl(photo2), credit: "kratikal.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · INTERNET PUBLIK BERINDEKS",
    note: "Bagian permukaan web terbuka yang dirayapi dan ditemukan mesin pencari setiap hari.",
    ready: true,
  },
  "jaringanTorAnonimitas": {
    photo: { src: assetUrl(photo3), credit: "blog.torproject.org", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · JARINGAN TOR ANONIMITAS",
    note: "Jaringan relai sukarelawan yang menyembunyikan identitas penggunanya di alamat .onion mereka.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "deepWebTakTerindeks",
  "bab-1": "internetPublikBerindeks",
  "bab-2": "jaringanTorAnonimitas",
  "bab-3": "deepWebTakTerindeks",
  "bab-4": "internetPublikBerindeks",
  "vonis": "jaringanTorAnonimitas",
  "sesudahnya": "deepWebTakTerindeks"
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
