import Link from "next/link";
import { ALL_CASES, stats } from "@/lib/cases";
import { formatDay } from "@/lib/story";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Semua Sumber & Riset — KOREX Studio",
  description: "196 sumber bacaan untuk 50 kasus kriminal KOREX: putusan, dakwaan, pemberitaan, dan ensiklopedia terkurasi.",
};

export default function SourcesPage() {
  const s = stats();
  return (
    <div className="wrap">
      <section className="case-hero">
        <span className="kicker">Bacaan wajib · sebelum membagikan</span>
        <h1>Semua Sumber &amp; Riset</h1>
        <p className="subtitle">
          {s.cases} kasus · {formatDay(s.sources)} sumber. Setiap video diakhiri bab SUMBER &amp; RISET ini —
          daftar yang sama yang tampil di bawah. Klik judul kasus untuk membuka berkas risetnya, atau langsung
          ke sumber pilihannya.
        </p>
      </section>
      <section className="block" style={{ marginTop: 36 }}>
        {ALL_CASES.map((c, i) => (
          <details className="srcgroup" key={c.slug} open={i === 0}>
            <summary>
              <span>{i + 1}. {c.title}</span>
              <small>{c.sources.length} sumber · {c.region} · {c.yearLabel}</small>
            </summary>
            <div className="inner">
              <Link href={`/criminal/${c.slug}`} style={{ color: "var(--paper)" }}>
                → Buka halaman riset kasus ini
              </Link>
              {c.sources.map((src) => (
                <div key={src.url + src.label}>
                  <a href={src.url} target="_blank" rel="noreferrer">
                    {src.publisher} — {src.label} ↗
                  </a>{" "}
                  <span>
                    ({src.kind}{src.note ? ` · ${src.note}` : ""})
                  </span>
                </div>
              ))}
            </div>
          </details>
        ))}
      </section>
      <p className="prose" style={{ marginTop: 28 }}>
        Atribusi: klaim pengadilan selalu kami tulis sebagai &ldquo;menurut dakwaan&rdquo; / &ldquo;menurut putusan&rdquo;.
        Sumber ensiklopedia dipakai untuk kronologi yang sudah mapan; putusan &amp; pemberitaan kontemporer
        diutamakan bila tersedia. Status hukum dapat berubah — prioritas selalu pada putusan resmi terbaru.
      </p>
    </div>
  );
}
