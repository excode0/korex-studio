import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/mode-samaran-browser.png";
import photo2 from "../assets/photos/penyedia-layanan-internet.jpg";
import photo3 from "../assets/photos/komputer-bersama-di-rumah.jpg";
import photo4 from "../assets/photos/dokumentasi-mode-samaran-chrome.png";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "modeSamaranBrowser": {
    photo: { src: assetUrl(photo1), credit: "techcult.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · MODE SAMARAN BROWSER",
    note: "Mode peramban yang tidak menyimpan riwayat lokal setelah sesi berakhir di perangkat penggunanya sendiri.",
    ready: true,
  },
  "penyediaLayananInternet": {
    photo: { src: assetUrl(photo2), credit: "www.educba.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · PENYEDIA LAYANAN INTERNET",
    note: "Penyedia jaringan yang tetap dapat melihat aktivitas kunjungan penggunanya apa pun mode peramban yang dipakai.",
    ready: true,
  },
  "komputerBersamaDiRumah": {
    photo: { src: assetUrl(photo3), credit: "askleo.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KOMPUTER BERSAMA DI RUMAH",
    note: "Perangkat bersama tempat mode samaran benar-benar berguna menyembunyikan sesi dari pengguna berikutnya.",
    ready: true,
  },
  "dokumentasiModeSamaranChrome": {
    photo: { src: assetUrl(photo4), credit: "techtimewithtimmy.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · DOKUMENTASI MODE SAMARAN CHROME",
    note: "Penjelasan resmi Google bahwa mode samaran tidak menyembunyikan aktivitas dari ISP dan situs yang dikunjungi.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "modeSamaranBrowser",
  "bab-1": "penyediaLayananInternet",
  "bab-2": "komputerBersamaDiRumah",
  "bab-3": "dokumentasiModeSamaranChrome",
  "bab-4": "modeSamaranBrowser",
  "vonis": "penyediaLayananInternet",
  "sesudahnya": "komputerBersamaDiRumah"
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
