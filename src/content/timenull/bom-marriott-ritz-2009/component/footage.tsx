import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/dani-dwi-permana.jpg";
import photo2 from "../assets/photos/nana-suryana-jaringan-hotel.jpg";
import photo3 from "../assets/photos/ritz-carlton-jakarta.jpg";
import photo4 from "../assets/photos/sisa-bom-rompi.jpg";
import photo5 from "../assets/photos/ruangan-pertemuan-bisnis.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
  ready?: boolean;
  filename?: string;
}

const PHOTOS = {
  "daniDwiPermana": {
    photo: { src: assetUrl(photo1), credit: "MichaelJLowe", license: "CC BY-SA 3.0", position: "center 18%" },
    label: "TOKOH · DANI DWI PERMANA",
    note: "Salah satu pembom bunuh diri JW Marriott menurut penyidikan.",
    ready: true,
  },
  "nanaSuryanaJaringanHotel": {
    photo: { src: assetUrl(photo2), credit: "MichaelJLowe", license: "CC BY-SA 3.0", position: "center 18%" },
    label: "TOKOH · NANA SURYANA / JARINGAN HOTEL",
    note: "Kurir & pendukung yang diadili terkait logistik serangan.",
    ready: true,
  },
  "ritzCarltonJakarta": {
    photo: { src: assetUrl(photo3), credit: "MichaelJLowe", license: "CC BY-SA 3.0", position: "center 50%" },
    label: "ARSIP · RITZ-CARLTON JAKARTA",
    note: "Hotel kedua yang diledakkan beberapa menit kemudian.",
    ready: true,
  },
  "sisaBomRompi": {
    photo: { src: assetUrl(photo4), credit: "MichaelJLowe", license: "CC BY-SA 3.0", position: "center 50%" },
    label: "ARSIP · SISA BOM & ROMPI",
    note: "Bukti forensik ledakan bunuh diri di dua hotel.",
    ready: true,
  },
  "ruanganPertemuanBisnis": {
    photo: { src: assetUrl(photo5), credit: "MichaelJLowe", license: "CC BY-SA 3.0", position: "center 50%" },
    label: "ARSIP · RUANGAN PERTEMUAN BISNIS",
    note: "Titik ledakan berada di area restoran tempat tamu asing sarapan.",
    ready: true,
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  "prolog": "daniDwiPermana",
  "bab-1": "nanaSuryanaJaringanHotel",
  "bab-2": "ritzCarltonJakarta",
  "bab-3": "sisaBomRompi",
  "bab-4": "ruanganPertemuanBisnis",
  "bab-5": "daniDwiPermana",
  "vonis": "nanaSuryanaJaringanHotel",
  "sesudahnya": "ritzCarltonJakarta"
};

export function pickFootage(_c: CaseSeed, chapter: Chapter, salt = 0, chapterId?: string): FootagePick {
  const key = chapterId ?? chapter.id;
  const mapped = BY_CHAPTER[key];
  if (mapped) return PHOTOS[mapped];
  const keys = Object.keys(PHOTOS) as Array<keyof typeof PHOTOS>;
  return PHOTOS[keys[Math.abs(salt) % keys.length]];
}

export function Footage({ c, chapter, chapterId, salt = 0, ...rest }: FootageProps) {
  const pick = pickFootage(c, chapter, salt, chapterId);
  return <TNFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note}
      filename={`src/content/timenull/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
