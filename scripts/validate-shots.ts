#!/usr/bin/env tsx
/**
 * Validator Tahap 2 (PROMPT-PRODUKSI-KRIMINAL): daftar shot harus GAGAL bila
 * - shot > 4 detik tanpa perubahan bermakna (motion kosong/pendek),
 * - reveals muncul sebelum anchor diucapkan (atau sesudah shot berikutnya mulai),
 * - subjects berisi hal yang tidak sedang dibahas pada segmen anchor itu,
 * - dua bab berurutan memakai tata letak sama (template shot pertama bab),
 * - aset tidak ada atau tanpa lisensi eksplisit.
 * Plus struktural: anchor wajib frasa persis dari naskah (ditemukan di timing),
 * template/status legal dari daftar yang diizinkan, field wajib lengkap.
 * Pakai: npx tsx scripts/validate-shots.ts [slug]
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const TEMPLATES = new Set([
  "HookCard", "DocumentCard", "Timeline", "QuoteCard", "PhotoFocus",
  "EvidenceBoard", "RelationMap", "FloorPlan", "VerdictTransform",
  "VictimTribute", "SourceCard",
]);
const LEGAL = new Set(["KLAIM", "DAKWAAN", "KESAKSIAN", "PERNYATAAN RESMI", "PUTUSAN"]);

type Shot = {
  id: string;
  chapterId: string;
  template: string;
  anchor: string;
  anchorStartMs: number;
  anchorStartInChapterMs: number;
  durationMs: number;
  startAbsMs: number;
  endAbsMs: number;
  asset: string;
  subjects: string[];
  reveals: string[];
  revealAtMs: number;
  legalStatus: string;
  motion: string;
};

type TimingWord = { text: string; startMs: number; endMs: number };
type TimingChapter = {
  id: string;
  durationMs: number;
  pauseAfterMs: number;
  chapterDurationMs: number;
  words: TimingWord[];
};

const normStream = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const significantTokens = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter((t) => /^[a-z]{3,}$/.test(t));

function main() {
  const root = process.cwd();
  const shotsPath = join(root, "data/shots.json");
  const timingPath = join(root, "data/timing.json");
  if (!existsSync(shotsPath)) { console.error("GAGAL: data/shots.json tidak ada."); process.exit(1); }
  if (!existsSync(timingPath)) { console.error("GAGAL: data/timing.json tidak ada."); process.exit(1); }

  const shotsDoc = JSON.parse(readFileSync(shotsPath, "utf8")) as { slug: string; shots: Shot[] };
  const timing = JSON.parse(readFileSync(timingPath, "utf8")) as {
    slug: string;
    chapters: TimingChapter[];
  };
  const slugFilter = process.argv[2];
  if (slugFilter && slugFilter !== shotsDoc.slug) {
    console.error(`GAGAL: shots.json berisi slug "${shotsDoc.slug}", diminta "${slugFilter}".`);
    process.exit(1);
  }
  if (shotsDoc.slug !== timing.slug) {
    console.error(`GAGAL: slug shots (${shotsDoc.slug}) != slug timing (${timing.slug}).`);
    process.exit(1);
  }

  const manifestPath = join(root, "src/content/kriminal", shotsDoc.slug, "manifest.json");
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as {
    cast: Array<{ label: string; imageUrl?: string; credit?: string; license?: string }>;
    places: Array<{ label: string; imageUrl?: string; credit?: string; license?: string }>;
    evidence: Array<{ label: string; imageUrl?: string; credit?: string; license?: string }>;
  };
  const assetByLabel = new Map<string, { label: string; imageUrl?: string; credit?: string; license?: string }>();
  for (const item of [...manifest.cast, ...manifest.places, ...manifest.evidence]) {
    assetByLabel.set(item.label.toLowerCase(), item);
  }

  const timingById = new Map(timing.chapters.map((c) => [c.id, c]));
  const errors: string[] = [];

  // kelompokkan per bab secara berurutan
  const byChapter = new Map<string, Shot[]>();
  for (const s of shotsDoc.shots) {
    const arr = byChapter.get(s.chapterId) ?? [];
    arr.push(s);
    byChapter.set(s.chapterId, arr);
  }

  // aturan 4: dua bab berurutan tidak boleh tata letak sama (template shot pertama)
  const chapterOrder = [...byChapter.keys()];
  for (let i = 1; i < chapterOrder.length; i++) {
    const prev = byChapter.get(chapterOrder[i - 1])![0].template;
    const cur = byChapter.get(chapterOrder[i])![0].template;
    if (prev === cur) {
      errors.push(`tata letak berurutan sama: ${chapterOrder[i - 1]} dan ${chapterOrder[i]} keduanya ${cur}`);
    }
  }

  for (const ch of timing.chapters) {
    if (!byChapter.has(ch.id)) errors.push(`bab ${ch.id} tidak punya shot`);
  }
  for (const id of byChapter.keys()) {
    if (!timingById.has(id)) errors.push(`shot memakai chapterId tidak dikenal: ${id}`);
  }

  for (const shot of shotsDoc.shots) {
    const tag = `${shot.id}/${shot.chapterId}`;
    if (!shot.anchor?.trim()) errors.push(`${tag}: anchor kosong`);
    if (!TEMPLATES.has(shot.template)) errors.push(`${tag}: template tidak dikenal (${shot.template})`);
    if (!LEGAL.has(shot.legalStatus)) errors.push(`${tag}: legalStatus tidak dikenal (${shot.legalStatus})`);
    if (!shot.motion?.trim()) errors.push(`${tag}: motion kosong`);
    if (!shot.subjects?.length) errors.push(`${tag}: subjects kosong`);
    if (!shot.reveals?.length) errors.push(`${tag}: reveals kosong`);

    // aturan 1: >4 detik tanpa perubahan bermakna
    if (shot.durationMs > 4000 && (shot.motion ?? "").trim().length < 30) {
      errors.push(`${tag}: durasi ${shot.durationMs}ms > 4 detik tanpa perubahan bermakna`);
    }
    if (shot.durationMs <= 0) errors.push(`${tag}: durasi tidak positif (${shot.durationMs}ms)`);

    // aturan 2: reveals sebelum anchor diucapkan (atau terlambat melewati shot berikutnya)
    if (shot.revealAtMs < shot.anchorStartMs) {
      errors.push(`${tag}: reveals muncul sebelum anchor diucapkan (revealAt ${shot.revealAtMs} < anchor ${shot.anchorStartMs})`);
    }

    const chapterShots = byChapter.get(shot.chapterId) ?? [];
    const idx = chapterShots.indexOf(shot);
    const next = chapterShots[idx + 1];
    if (next && shot.revealAtMs >= next.anchorStartMs) {
      errors.push(`${tag}: reveals terlambat (sudah masuk shot berikutnya ${next.id})`);
    }

    // anchor harus ditemukan pada stream timing bab ini, dan startMs cocok
    const tch = timingById.get(shot.chapterId);
    if (tch) {
      let streamStr = "";
      const spans: Array<{ a: number; b: number; ms: number }> = [];
      for (const w of tch.words) {
        const n = normStream(w.text);
        spans.push({ a: streamStr.length, b: streamStr.length + n.length, ms: w.startMs });
        streamStr += n;
      }
      const na = normStream(shot.anchor);
      const pos = streamStr.indexOf(na);
      if (pos < 0) {
        errors.push(`${tag}: anchor tidak ditemukan dalam naskah bertiming bab ini`);
      } else {
        const expected = spans.find((sp) => sp.a <= pos && pos < sp.b)?.ms ?? spans[spans.length - 1]?.ms;
        if (expected !== shot.anchorStartInChapterMs) {
          errors.push(`${tag}: anchorStartInChapterMs ${shot.anchorStartInChapterMs} != timing ${expected}`);
        }
      }
      // aturan 3: subjects harus dibahas pada segmen anchor ini
      const segStart = shot.anchorStartInChapterMs;
      const segEnd = next ? next.anchorStartInChapterMs : tch.durationMs;
      const segTokens = new Set<string>();
      for (const w of tch.words) {
        if (w.startMs >= segStart && w.startMs < segEnd) {
          for (const t of significantTokens(w.text)) segTokens.add(t);
        }
      }
      for (const subj of shot.subjects ?? []) {
        const toks = [...new Set(significantTokens(subj))];
        const missing = toks.filter((t) => !segTokens.has(t));
        if (toks.length && missing.length) {
          errors.push(`${tag}: subject "${subj}" tidak dibahas pada segmen anchor (tidak ada: ${missing.join(", ")})`);
        }
      }
    }

    // klaim wajib tampil bersama statusnya pada frame yang sama
    if (shot.legalStatus === "KLAIM" && !shot.reveals.join(" ").toUpperCase().includes("KLAIM")) {
      errors.push(`${tag}: shot KLAIM tanpa label status KLAIM pada reveals`);
    }

    // aturan 5: aset harus ada dan berlisensi eksplisit
    if (shot.asset !== "teks/grafis") {
      const item = assetByLabel.get(shot.asset.toLowerCase());
      if (!item) {
        errors.push(`${tag}: aset "${shot.asset}" tidak ditemukan di manifest`);
      } else if (!item.imageUrl || !item.imageUrl.startsWith("https://")) {
        errors.push(`${tag}: aset "${shot.asset}" tanpa foto https`);
      } else if (!item.credit?.trim()) {
        errors.push(`${tag}: aset "${shot.asset}" tanpa kredit`);
      } else if (!item.license?.trim() || item.license.toLowerCase().includes("lihat halaman")) {
        errors.push(`${tag}: aset "${shot.asset}" tanpa lisensi eksplisit ("${item.license ?? ""}")`);
      }
    }
  }

  // urutan waktu harus menaik per bab
  for (const [cid, arr] of byChapter) {
    for (let i = 1; i < arr.length; i++) {
      if (arr[i].anchorStartMs <= arr[i - 1].anchorStartMs) {
        errors.push(`${cid}: anchor tidak menaik pada ${arr[i].id} (urutan array bab mengikuti naskah)`);
      }
    }
  }

  console.log(`Validator shots — slug=${shotsDoc.slug} shots=${shotsDoc.shots.length} bab=${chapterOrder.length}`);
  console.log(`Tata letak per bab: ${chapterOrder.map((c) => `${c}=${byChapter.get(c)![0].template}`).join(" · ")}`);
  const maxDur = Math.max(...shotsDoc.shots.map((s) => s.durationMs));
  console.log(`Durasi shot terpanjang: ${maxDur} ms`);
  if (errors.length) {
    console.error(`\nVALIDATOR SHOTS GAGAL (${errors.length}):`);
    errors.forEach((e) => console.error(" ✗", e));
    process.exit(1);
  }
  console.log("\nVALIDATOR SHOTS LULUS — 5 aturan Tahap 2 terpenuhi.");
}

main();
