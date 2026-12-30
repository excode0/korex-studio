import { uploadShort, YouTubeError, type UploadShortOptions, type YouTubePrivacy } from "../src/lib/youtube";

function parseArgs(argv: string[]): UploadShortOptions {
  const options: UploadShortOptions = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--") continue;
    const value = argv[i + 1];
    const take = () => {
      if (!value || value.startsWith("--")) throw new YouTubeError(`Nilai untuk ${arg} tidak ada.`, "INVALID_INPUT", 400);
      i++;
      return value;
    };
    if (arg === "--file") options.file = take();
    else if (arg === "--slug") options.slug = take();
    else if (arg === "--title") options.title = take();
    else if (arg === "--description") options.description = take();
    else if (arg === "--tags") options.tags = take().split(",").map((t) => t.trim()).filter(Boolean);
    else if (arg === "--privacy") options.privacyStatus = take() as YouTubePrivacy;
    else if (arg === "--category") options.categoryId = take();
    else if (arg === "--made-for-kids") options.madeForKids = true;
    else if (arg === "--publish-at") options.publishAt = take();
    else if (arg.startsWith("--publish-at=")) options.publishAt = arg.slice("--publish-at=".length);
    else if (arg === "--help" || arg === "-h") {
      console.log([
        "Usage: npm run youtube:upload -- [options]",
        "",
        "Options:",
        "  --file <path>         Path MP4 relatif root proyek (default: out/<slug>.mp4)",
        "  --slug <slug>         Ambil judul/deskripsi/tag default dari konten",
        "  --title <text>        Override judul (YouTube menambahkan #Shorts)",
        "  --description <text>  Override deskripsi",
        "  --tags <a,b,c>        Override tags dipisah koma",
        "  --privacy <status>    private (default) | unlisted | public",
        "  --category <id>       ID kategori YouTube (default: 24)",
        "  --made-for-kids       Tandai made for kids",
        "  --publish-at <iso>    Jadwalkan publikasi (ISO 8601, wajib --privacy private)",
      ].join("\n"));
      process.exit(0);
    } else {
      throw new YouTubeError(`Argumen tidak dikenal: ${arg}`, "INVALID_INPUT", 400);
    }
  }
  return options;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (!options.file && !options.slug) {
    throw new YouTubeError("Minimal isi --file atau --slug. Jalankan dengan --help untuk bantuan.", "INVALID_INPUT", 400);
  }
  console.log("Mengunggah ke YouTube Shorts...");
  const result = await uploadShort(options);
  console.log(JSON.stringify(result, null, 2));
}

main().catch((error) => {
  if (error instanceof YouTubeError) {
    console.error(`Gagal [${error.code}]: ${error.message}`);
  } else {
    console.error(error);
  }
  process.exit(1);
});
