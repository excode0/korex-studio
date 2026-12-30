import React from "react";
import type { PremiumPhoto } from "../../../../remotion/premium/primitives";
import { TNFootagePlate } from "../../ui";
import type { Chapter } from "../../../../lib/story";
import type { CaseSeed } from "../../../types";
import type { FootageProps } from "../../../component-types";
import { assetUrl } from "../../../../lib/asset-url";
import photo1 from "../assets/photos/bangka-tin-mines-2022.jpg";
import photo2 from "../assets/photos/pengadilan-tipikor-jakarta-pusat.jpg";
import photo3 from "../assets/photos/ponton-timah-apung.jpg";
import photo4 from "../assets/photos/mahkamah-agung-ri.jpg";

export interface FootagePick {
  photo: PremiumPhoto;
  label: string;
  note?: string;
}

const BANGKA = assetUrl(photo1);
const KEJAGUNG = assetUrl(photo2);

const PHOTOS = {
  bangkaWide: {
    photo: {
      src: BANGKA,
      credit: "Nrg800 / Planet NICFI (Wikimedia Commons)",
      license: "CC BY-SA 4.0",
      position: "center 50%",
    },
    label: "KONTEKS · BEKAS TAMBANG TIMAH, BANGKA",
    note: "Citra satelit Planet NICFI (2022) — gambaran umum, bukan lokasi spesifik kasus.",
  },
  bangkaPit: {
    photo: {
      src: BANGKA,
      credit: "Nrg800 / Planet NICFI (Wikimedia Commons)",
      license: "CC BY-SA 4.0",
      position: "center 32%",
    },
    label: "KONTEKS · WILAYAH IUP PT TIMAH",
    note: "Citra satelit Planet NICFI (2022) — sebaran tambang di Bangka Belitung.",
  },
  kejagungCourt: {
    photo: {
      src: KEJAGUNG,
      credit: "disway.id",
      license: "web-image; verifikasi lisensi sebelum publikasi",
      position: "center 42%",
    },
    label: "KONTEKS · PENGADILAN TIPIKOR JAKARTA PUSAT",
    note: "Gedung Pengadilan Tipikor Jakarta Pusat — konteks persidangan perkara.",
  },
  kejagungWide: {
    photo: {
      src: KEJAGUNG,
      credit: "disway.id",
      license: "web-image; verifikasi lisensi sebelum publikasi",
      position: "center 55%",
    },
    label: "KONTEKS · GEDUNG PENGADILAN TIPIKOR JAKARTA PUSAT",
    note: "Konteks proses hukum perkara tata niaga timah.",
  },
  ponton: {
    photo: {
      src: assetUrl(photo3),
      credit: "Cun Cun (Wikimedia Commons)",
      license: "CC BY-SA 4.0",
      position: "center 45%",
    },
    label: "KONTEKS · PONTON TIMAH APUNG",
    note: "Foto konteks penambangan timah apung di Bangka Belitung.",
  },
  mahkamah: {
    photo: {
      src: assetUrl(photo4),
      credit: "BxHxTxCx (Wikimedia Commons)",
      license: "CC BY-SA 2.0",
      position: "center 30%",
    },
    label: "KONTEKS · GEDUNG MAHKAMAH AGUNG RI",
    note: "Arsip Gedung Mahkamah Agung — konteks kasasi.",
  },
} satisfies Record<string, FootagePick>;

const BY_CHAPTER: Record<string, keyof typeof PHOTOS> = {
  prolog: "bangkaWide",
  "bab-1": "bangkaPit",
  "bab-2": "bangkaWide",
  "bab-3": "kejagungCourt",
  "bab-4": "ponton",
  "bab-5": "mahkamah",
  vonis: "kejagungWide",
  sesudahnya: "ponton",
};

export function pickFootage(_c: CaseSeed, chapter: Chapter, salt = 0, chapterId?: string): FootagePick {
  const key = chapterId ?? chapter.id;
  const mapped = BY_CHAPTER[key];
  if (mapped) return PHOTOS[mapped];
  return salt % 2 === 0 ? PHOTOS.bangkaWide : PHOTOS.kejagungWide;
}

export function Footage({ c, chapter, chapterId, salt = 0, ...rest }: FootageProps) {
  const pick = pickFootage(c, chapter, salt, chapterId);
  return <TNFootagePlate {...rest} slug={c.slug} chapterId={chapterId ?? chapter.id} photo={pick.photo} label={pick.label} note={pick.note} filename={`src/content/timenull/${c.slug}/assets/${chapterId ?? chapter.id}.mp4`} />;
}
