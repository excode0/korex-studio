import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { EXFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/potensiometer-joystick-analog.jpg";
import photo2 from "../assets/photos/kontak-geser-potensiometer.png";
import photo3 from "../assets/photos/kontroler-gim-konsol.jpg";
import photo4 from "../assets/photos/titik-tengah-netral-stik-analog.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "potensiometerJoystickAnalog": {
    photo: { src: assetUrl(photo1), credit: "circuitstoday.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · POTENSIOMETER JOYSTICK ANALOG",
    note: "Resistor variabel putar yang porosnya terhubung tuas dan resistansinya berubah sesuai kemiringan tuas gimnya.",
    ready: true,
  },
  "kontakGeserPotensiometer": {
    photo: { src: assetUrl(photo2), credit: "electronics.stackexchange.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 18%" },
    label: "TOKOH · KONTAK GESER POTENSIOMETER",
    note: "Penyapu kontak yang bergerak sepanjang elemen resistif untuk menghasilkan resistansi proporsional kemiringan tuasnya.",
    ready: true,
  },
  "kontrolerGimKonsol": {
    photo: { src: assetUrl(photo3), credit: "thichcacanh.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · KONTROLER GIM KONSOL",
    note: "Perangkat tempat joystick analog potensiometernya membaca kemiringan tuas menjadi arah gerak karakter gimnya.",
    ready: true,
  },
  "titikTengahNetralStikAnalog": {
    photo: { src: assetUrl(photo4), credit: "storage.googleapis.com", license: "web-image; verifikasi lisensi sebelum publikasi", position: "center 50%" },
    label: "ARSIP · TITIK TENGAH NETRAL STIK ANALOG",
    note: "Nilai resistansi tengah potensiometer yang menjadi posisi diam tuas sebelum digerakkan pemain gimnya.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "potensiometerJoystickAnalog",
  "bab-1": "kontakGeserPotensiometer",
  "bab-2": "kontrolerGimKonsol",
  "bab-3": "titikTengahNetralStikAnalog",
  "bab-4": "potensiometerJoystickAnalog",
  "vonis": "kontakGeserPotensiometer",
  "sesudahnya": "kontrolerGimKonsol"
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
