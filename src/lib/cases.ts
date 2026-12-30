import { ALL_CASES } from "../content/cases";
import type { CaseSeed, ChannelId, RealAsset } from "../content/types";
import { buildChapters, type Chapter } from "./story";

export { ALL_CASES };

export function getCaseBySlug(slug: string): CaseSeed | undefined {
  return ALL_CASES.find((c) => c.slug === slug);
}

export function getChapters(c: CaseSeed): Chapter[] {
  return buildChapters(c);
}

/** Urutan prioritas aset untuk sampul kartu web: tokoh utama, tempat, lalu bukti.
 *  (Di video, kartu foto kini dipicu sinkron-narasi oleh matcher di lib/story.ts.) */
export function introAssets(c: CaseSeed): Array<RealAsset & { role?: string }> {
  const pick = (arr: Array<Omit<RealAsset, "kind"> & { role?: string; wikiTitle?: string }>, kind: RealAsset["kind"]) =>
    arr.map((a) => ({ ...a, kind }));
  return [
    ...pick(c.cast.slice(0, 3), "tokoh"),
    ...pick(c.places.slice(0, 2), "tempat"),
    ...pick(c.evidence.slice(0, 1), "bukti"),
    ...pick(c.cast.slice(3), "tokoh"),
    ...pick(c.places.slice(2), "tempat"),
    ...pick(c.evidence.slice(1), "bukti"),
  ];
}

export function coverAsset(c: CaseSeed): (RealAsset & { role?: string }) | undefined {
  const all = introAssets(c);
  return all.find((a) => a.imageUrl) ?? all[0];
}

export function stats() {
  const photoCount = ALL_CASES.reduce(
    (a, c) => a + [...c.cast, ...c.places, ...c.evidence].filter((x) => x.imageUrl).length, 0);
  const sourceCount = ALL_CASES.reduce((a, c) => a + c.sources.length, 0);
  return {
    cases: ALL_CASES.length,
    indonesia: ALL_CASES.filter((c) => c.region === "Indonesia").length,
    dunia: ALL_CASES.filter((c) => c.region === "Dunia").length,
    photos: photoCount,
    sources: sourceCount,
  };
}

export const CHANNEL_IDS: ChannelId[] = ["timenull", "korex", "excode"];

export interface ChannelMeta {
  id: ChannelId;
  label: string;
  tagline: string;
  description: string;
}

export const CHANNEL_META: Record<ChannelId, ChannelMeta> = {
  timenull: {
    id: "timenull",
    label: "TimeNull",
    tagline: "Noir berkas kasus",
    description:
      "Kriminal, dunia bawah tanah, dan misteri — diriset tuntas dari putusan pengadilan, dakwaan, dan pemberitaan teratribusi.",
  },
  korex: {
    id: "korex",
    label: "Korex",
    tagline: "Fakta unik & sains",
    description:
      "Fakta menarik, sains, sejarah, dan alam — diceritakan hangat dan terverifikasi sumbernya.",
  },
  excode: {
    id: "excode",
    label: "EXCODE",
    tagline: "Cara kerja teknologi",
    description:
      "Lembar teknis minimal: bagaimana teknologi di sekeliling kita sesungguhnya bekerja, tahap demi tahap.",
  },
};

export function channelOf(c: CaseSeed): ChannelId {
  return c.channel ?? "timenull";
}

export function casesByChannel(ch: ChannelId): CaseSeed[] {
  return ALL_CASES.filter((c) => channelOf(c) === ch);
}

export function channelStats(ch: ChannelId) {
  const list = casesByChannel(ch);
  return {
    cases: list.length,
    photos: list.reduce(
      (a, c) => a + [...c.cast, ...c.places, ...c.evidence].filter((x) => x.imageUrl).length, 0),
    sources: list.reduce((a, c) => a + c.sources.length, 0),
  };
}

export function relatedCases(c: CaseSeed, n = 3): CaseSeed[] {
  return ALL_CASES.filter((x) => x.slug !== c.slug)
    .sort((a, b) => {
      const score = (x: CaseSeed) =>
        (x.subGenre === c.subGenre ? 2 : 0) + (x.region === c.region ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, n);
}

export { STATUS_LABEL, SUBGENRE_LABEL } from "./labels";
