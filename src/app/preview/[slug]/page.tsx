import Link from "next/link";
import { BookOpen, ExternalLink } from "lucide-react";
import { getCaseBySlug } from "@/lib/cases";
import { buildChapters, chapterFrames } from "@/lib/story";
import { PreviewRoom, type PreviewChapter } from "@/components/player/PreviewRoom";

export default async function PreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseBySlug(slug);

  if (!c) {
    return (
      <div className="wrap" style={{ padding: "80px 24px" }}>
        <h1 style={{ fontFamily: "var(--display)", fontSize: 48, textTransform: "uppercase" }}>Kasus tidak ditemukan</h1>
        <p style={{ marginTop: 12 }}><Link href="/" style={{ color: "var(--brass)", textDecoration: "underline" }}>← Kembali ke katalog</Link></p>
      </div>
    );
  }

  const chapters: PreviewChapter[] = [];
  let at = 0;
  for (const ch of buildChapters(c)) {
    chapters.push({ id: ch.id, chapter: ch.chapter, headline: ch.headline, dateLabel: ch.dateLabel, start: at });
    at += chapterFrames(ch);
  }

  return (
    <div className="preview-room">
      <div className="wrap preview-grid">
        <PreviewRoom slug={c.slug} durationInFrames={at} chapters={chapters} caseSeed={c} />

        <aside className="preview-side">
          <span className="kicker">Pratinjau Remotion · 1080×1920 · 30fps</span>
          <h1>{c.title}</h1>
          <p className="sub">{c.hook}</p>
          <div className="notebox">
            <b>Cara menonton — </b>
            Setiap tokoh, tempat, dan bukti <b>muncul sebagai foto arsip nyata tepat saat namanya diucapkan</b>
            narasi, melayang di atas ilustrasi beranimasi yang menjadi panggungnya. Bab terakhir
            selalu <b>SUMBER &amp; RISET</b>. Klik bab di sebelah kiri untuk melompat.
          </div>
          <div className="notebox" id="sumber">
            <b><BookOpen size={15} style={{ verticalAlign: "-2px" }} /> Sumber bab terakhir — </b>
            <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
              {c.sources.map((s) => (
                <div key={s.url + s.label}>
                  <a href={s.url} target="_blank" rel="noreferrer" style={{ color: "var(--brass)", textDecoration: "underline", textUnderlineOffset: 3 }}>
                    {s.publisher} — {s.label} <ExternalLink size={13} style={{ verticalAlign: "-2px" }} />
                  </a>
                  {s.note && <div style={{ color: "var(--fog)", fontSize: 14 }}>{s.note}</div>}
                </div>
              ))}
            </div>
          </div>
          <div className="cta-row">
            <Link className="btn" href={`/criminal/${c.slug}`}>Baca riset lengkap</Link>
            <Link className="btn ghost" href="/">← Katalog</Link>
          </div>
          {c.status === "berjalan" && (
            <div className="warnbox"><b>Status berjalan — </b>{c.statusNote}</div>
          )}
        </aside>
      </div>
    </div>
  );
}
