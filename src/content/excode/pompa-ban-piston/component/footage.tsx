import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/piston-pompa-ban-manual.jpg";
import photo2 from "../assets/photos/klep-satu-arah-pompa.jpg";
import photo3 from "../assets/photos/ban-sepeda-kempis-pengguna.jpg";
import photo4 from "../assets/photos/silinder-udara-pompa-ban.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "pistonPompaBanManual": {
    photo: { src: assetUrl(photo1), credit: "www.bike24.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PISTON POMPA BAN MANUAL",
    note: "Torak silinder penarik dan pemampat udara pompa ban tangan yang memampatkan udara masuk ke ban sepeda penggunanya.",
    ready: true,
  },
  "klepSatuArahPompa": {
    photo: { src: assetUrl(photo2), credit: "blog.boshart.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KLEP SATU ARAH POMPA",
    note: "Katup dasar silinder yang membuka hanya saat tekanan pompa melampaui tekanan ban menyalurkan udara masuk ke pentil.",
    ready: true,
  },
  "banSepedaKempisPengguna": {
    photo: { src: assetUrl(photo3), credit: "www.amazon.com.be", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · BAN SEPEDA KEMPIS PENGGUNA",
    note: "Roda sepeda yang ban dalamnya diisi udara bertekanan oleh pompa piston tangannya sampai keras kembali dipakai.",
    ready: true,
  },
  "silinderUdaraPompaBan": {
    photo: { src: assetUrl(photo4), credit: "hyco.de", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · SILINDER UDARA POMPA BAN",
    note: "Ruang silinder logam tempat piston memampatkan udara masuk dari intakenya sebelum didorong ke ban sepeda.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "pistonPompaBanManual",
  "bab-1": "klepSatuArahPompa",
  "bab-2": "banSepedaKempisPengguna",
  "bab-3": "silinderUdaraPompaBan",
  "bab-4": "pistonPompaBanManual",
  "vonis": "klepSatuArahPompa",
  "sesudahnya": "banSepedaKempisPengguna"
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
