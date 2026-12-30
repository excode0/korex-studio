import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ALL_CASES } from "../src/content/cases/index";
import { SUBGENRE_LABEL } from "../src/lib/cases";
import { totalFrames } from "../src/lib/story";
import { buildYouTubeMetadata, videoRelPath } from "../src/lib/youtube";

const CATEGORY_LABEL: Record<string, string> = {
  "1": "Film & Animation",
  "2": "Autos & Vehicles",
  "10": "Music",
  "15": "Pets & Animals",
  "17": "Sports",
  "19": "Travel & Events",
  "20": "Gaming",
  "22": "People & Blogs",
  "23": "Comedy",
  "24": "Entertainment",
  "25": "News & Politics",
  "26": "Howto & Style",
  "27": "Education",
  "28": "Science & Technology",
  "29": "Nonprofits & Activism",
  "30": "Movies",
  "31": "Anime/Animation",
  "32": "Action/Adventure",
  "33": "Classics",
  "34": "Comedy",
  "35": "Documentary",
  "36": "Drama",
  "37": "Family",
  "38": "Foreign",
  "39": "Horror",
  "40": "Sci-Fi/Fantasy",
  "41": "Thriller",
  "42": "Shorts",
  "43": "Shows",
  "44": "Trailers",
};

function mmss(totalSeconds: number): string {
  const s = Math.round(totalSeconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

const outDir = join(process.cwd(), "out", "youtube");
mkdirSync(outDir, { recursive: true });

const lines: string[] = [];
for (const c of ALL_CASES) {
  const fileRel = videoRelPath(c);
  const meta = buildYouTubeMetadata({ slug: c.slug, file: fileRel, privacyStatus: "private" }, fileRel);
  const seconds = totalFrames(c) / 30;
  const eligible = seconds <= 180;
  const hashtags = ["#Shorts", "#Korex", "#Kriminal", c.region === "Indonesia" ? "#Indonesia" : "#TrueCrime"];
  const playlist = `KOREX — ${SUBGENRE_LABEL[c.subGenre]}`;
  const uploadArgs = `npm run youtube:upload -- --file ${fileRel} --slug ${c.slug} --privacy unlisted`;
  const apiBody = JSON.stringify({ file: fileRel, slug: c.slug, privacyStatus: "private" }, null, 2);

  const md = [
    `# YouTube Upload — ${c.title}`,
    "",
    `- **Slug:** \`${c.slug}\``,
    `- **File video:** \`${fileRel}\``,
    `- **Durasi:** ${mmss(seconds)} (${seconds.toFixed(1)} detik)`,
    `- **Format:** 1080×1920 vertikal · 30 fps · H.264 + AAC`,
    `- **Status Shorts:** ${eligible ? "memenuhi syarat durasi (≤ 3 menit) dan vertikal" : "TIDAK memenuhi syarat Shorts — durasi > 3 menit; perlu dipotong ≤ 3 menit atau upload sebagai video reguler"}`,
    `- **Kategori:** ${meta.categoryId} — ${CATEGORY_LABEL[meta.categoryId] ?? "Lainnya"}`,
    `- **Privacy rekomendasi:** private/unlisted untuk review; public setelah disetujui`,
    `- **Bahasa:** Indonesia (id)`,
    `- **Made for kids:** ${meta.madeForKids ? "Ya" : "Tidak"}`,
    `- **Playlist rekomendasi:** ${playlist}`,
    `- **Status kasus:** ${c.status}`,
    ...(c.contentWarning ? [`- **Content warning:** ${c.contentWarning}`] : []),
    "",
    ...(eligible ? [] : [
      "> **PERHATIAN:** Durasi konten ini melebihi batas 3 menit YouTube Shorts. Jika tetap diunggah apa adanya, YouTube akan memperlakukannya sebagai video vertikal biasa, bukan Shorts. Potong video menjadi ≤ 3 menit sebelum upload sebagai Shorts.",
      "",
    ]),
    "## 1. Judul",
    "",
    "```text",
    meta.title,
    "```",
    "",
    `Panjang judul: ${meta.title.length}/100 karakter.`,
    "",
    "## 2. Deskripsi",
    "",
    "```text",
    meta.description,
    "```",
    "",
    `Panjang deskripsi: ${meta.description.length}/5000 karakter.`,
    "",
    "## 3. Tags",
    "",
    "```text",
    meta.tags.join(", "),
    "```",
    "",
    "## 4. Hashtag",
    "",
    hashtags.join(" "),
    "",
    "## 5. Sumber & atribusi",
    "",
    ...c.sources.map((s) => `- ${s.publisher} — [${s.label}](${s.url})`),
    "",
    "## 6. Upload",
    "",
    "CLI:",
    "",
    "```bash",
    uploadArgs,
    "```",
    "",
    "API (POST `/api/youtube/upload`):",
    "",
    "```json",
    apiBody,
    "```",
    "",
  ].join("\n");

  writeFileSync(join(outDir, `${c.slug}.md`), md, "utf8");
  lines.push(`- [${c.slug}](youtube/${c.slug}.md) — ${mmss(seconds)}${eligible ? "" : " — **> 3 menit, bukan Shorts**"}`);
}

const index = [
  "# Daftar Konten YouTube",
  "",
  `Total: ${ALL_CASES.length} konten. File metadata per konten ada di folder ini; video final di \`out/<channel>/<slug>.mp4\` (time-null/korex/excode).`,
  "",
  ...lines,
  "",
].join("\n");
writeFileSync(join(outDir, "index.md"), index, "utf8");
console.log(`Metadata YouTube dibuat: ${ALL_CASES.length} file di ${outDir}`);
