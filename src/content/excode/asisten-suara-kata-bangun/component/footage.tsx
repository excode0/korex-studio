import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/chip-dsp-kata-bangun.jpg";
import photo2 from "../assets/photos/frasa-pemicu-asisten.png";
import photo3 from "../assets/photos/ruang-bersama-pengguna.jpg";
import photo4 from "../assets/photos/audio-perintah-setelah-bangun.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "chipDspKataBangun": {
    photo: { src: assetUrl(photo1), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · CHIP DSP KATA BANGUN",
    note: "Prosesor sinyal hemat daya yang terus mencocokkan audio dengan frasa pemicu secara lokal di ponsel.",
    ready: true,
  },
  "frasaPemicuAsisten": {
    photo: { src: assetUrl(photo2), credit: "onlymyenglish.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · FRASA PEMICU ASISTEN",
    note: "Pola kata pendek seperti Hai Siri yang membangungkan asisten penuh setelah cocok di chip lokal.",
    ready: true,
  },
  "ruangBersamaPengguna": {
    photo: { src: assetUrl(photo3), credit: "cl.pinterest.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · RUANG BERSAMA PENGGUNA",
    note: "Lingkungan tempat chip kata bangun terus mendengarkan frasa pemicu tanpa merekam percakapan utuh.",
    ready: true,
  },
  "audioPerintahSetelahBangun": {
    photo: { src: assetUrl(photo4), credit: "www.youtube.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · AUDIO PERINTAH SETELAH BANGUN",
    note: "Bagian suara sesudah frasa pemicu yang dikirim ke server setelah chip lokal mengenali namanya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "chipDspKataBangun",
  "bab-1": "frasaPemicuAsisten",
  "bab-2": "ruangBersamaPengguna",
  "bab-3": "audioPerintahSetelahBangun",
  "bab-4": "chipDspKataBangun",
  "vonis": "frasaPemicuAsisten",
  "sesudahnya": "ruangBersamaPengguna"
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
