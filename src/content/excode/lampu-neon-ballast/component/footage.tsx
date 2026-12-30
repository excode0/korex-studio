import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/ballast-lampu-neon.jpg";
import photo2 from "../assets/photos/starter-lampu-neon.jpg";
import photo3 from "../assets/photos/ruangan-kantor-sekolah.jpg";
import photo4 from "../assets/photos/gas-argon-merkuri-tabung.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "ballastLampuNeon": {
    photo: { src: assetUrl(photo1), credit: "lamphq.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · BALLAST LAMPU NEON",
    note: "Induktor penstabil arus lampu tabung yang menghasilkan lonjakan tegangan penyalaan gas di dalam tabung fluoresen panjangnya.",
    ready: true,
  },
  "starterLampuNeon": {
    photo: { src: assetUrl(photo2), credit: "www.batteriesplus.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · STARTER LAMPU NEON",
    note: "Sakelar bimetal mungil yang memanaskan filamen tabung dan terputus memicu lonjakan penyalaan gasnya yang pertama kali.",
    ready: true,
  },
  "ruanganKantorSekolah": {
    photo: { src: assetUrl(photo3), credit: "tr.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RUANGAN KANTOR SEKOLAH",
    note: "Tempat deretan tabung neon ballast starter-nya menerangi ruangan-ruangan besar setiap hari kerja penggunanya.",
    ready: true,
  },
  "gasArgonMerkuriTabung": {
    photo: { src: assetUrl(photo4), credit: "samkun.en.ec21.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · GAS ARGON MERKURI TABUNG",
    note: "Campuran gas pengisi tabung neon yang terionisasi menjadi plasma bercahaya menghantam fosfor dinding dalamnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "ballastLampuNeon",
  "bab-1": "starterLampuNeon",
  "bab-2": "ruanganKantorSekolah",
  "bab-3": "gasArgonMerkuriTabung",
  "bab-4": "ballastLampuNeon",
  "vonis": "starterLampuNeon",
  "sesudahnya": "ruanganKantorSekolah"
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
