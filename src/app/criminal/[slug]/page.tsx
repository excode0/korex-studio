import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Play, BookOpen, ExternalLink } from "lucide-react";
import { ALL_CASES, getCaseBySlug, relatedCases, STATUS_LABEL, SUBGENRE_LABEL } from "@/lib/cases";
import { AssetCard } from "@/components/studio/AssetCard";
import { CaseCard } from "@/components/studio/CaseCard";
import { toCardData } from "@/lib/card-data";
import { formatDay } from "@/lib/story";

export function generateStaticParams() {
  return ALL_CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseBySlug(slug);
  if (!c) return { title: "Kasus tidak ditemukan — KOREX Studio" };
  return {
    title: `${c.title} — KOREX Studio`,
    description: `${c.subtitle}. ${c.summary.slice(0, 160)}…`,
  };
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseBySlug(slug);
  if (!c) notFound();

  const photos = [...c.cast, ...c.places, ...c.evidence].filter((x) => x.imageUrl).length;
  const heroCast = c.cast.slice(0, 4);

  return (
    <div className="wrap">
      <article>
        <div className="case-hero">
          <span className="kicker">{c.region} · {SUBGENRE_LABEL[c.subGenre]} · {c.yearLabel}</span>
          <h1>{c.title}</h1>
          <p className="subtitle">{c.subtitle}</p>
          <div className="meta" style={{ marginTop: 18 }}>
            <span className={c.status === "berjalan" || c.status === "belum-terpecahkan" ? "warn" : "ok"}>{STATUS_LABEL[c.status]}</span>
            <span>{c.dayCounterLabel}</span>
            <span>{photos} foto arsip nyata</span>
            <span>{c.sources.length} sumber bacaan</span>
          </div>
          <div className="warnbox"><b>Catatan konten — </b>{c.contentWarning}</div>
          <div className="cta-row">
            <Link className="btn" href={`/preview/${c.slug}`}><Play size={18} /> Tonton video vertikal</Link>
            <a className="btn ghost" href="#sumber"><BookOpen size={18} /> Sumber &amp; riset</a>
          </div>
        </div>

        <div className="strip" aria-label={`Foto nyata tokoh ${c.title}`}>
          {heroCast.map((p) => (
            <figure key={p.label}>
              {p.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.imageUrl} alt={p.label} className="duotone" loading="lazy" />
              ) : (
                <div style={{ aspectRatio: "4/3", display: "grid", placeItems: "center", background: "#141b24", padding: 14, textAlign: "center" }}>
                  <span style={{ fontFamily: "var(--display)", fontWeight: 900, letterSpacing: "0.16em", fontSize: 12, color: "var(--fog)", textTransform: "uppercase" }}>
                    Kartu warna<br />{p.label}
                  </span>
                </div>
              )}
              <figcaption>{p.label}<small>{p.role} · {p.credit ?? "foto arsip berlisensi"}</small></figcaption>
            </figure>
          ))}
        </div>

        <section className="block">
          <h2>Ringkasan Riset<span>apa yang sudah terbukti — dan apa yang belum</span></h2>
          <p className="prose">{c.summary}</p>
          <p className="prose"><b style={{ fontFamily: "var(--display)", letterSpacing: "0.08em" }}>STATUS HUKUM — </b>{c.statusNote}</p>
        </section>

        <section className="block">
          <h2>Tokoh — Nyata Dulu<span>foto asli sebelum ilustrasi</span></h2>
          <div className="people">
            {c.cast.map((p) => <AssetCard key={p.label} asset={p} showRole />)}
          </div>
        </section>

        <section className="block">
          <h2>Tempat &amp; Bukti<span>yang benar-benar ada</span></h2>
          <div className="people">
            {c.places.map((p) => <AssetCard key={p.label} asset={p} />)}
            {c.evidence.map((p) => <AssetCard key={p.label} asset={p} />)}
          </div>
        </section>

        <section className="block">
          <h2>Kronologi<span>{c.dayCounterLabel.toLowerCase()}</span></h2>
          <div className="timeline">
            {c.milestones.map((m) => (
              <div className="titem" key={m.chapter + m.dateLabel}>
                <span className="when">{m.dateLabel}</span>
                <span className="daylab">HARI KE-{formatDay(m.day).replace("−", "−")}</span>
                <h3>{m.headline}</h3>
                {m.lines.map((ln, i) => <p key={i}>{ln}</p>)}
              </div>
            ))}
          </div>
        </section>

        <section className="block">
          <h2>Putusan<span>menurut pengadilan</span></h2>
          <div className="verdictbox">
            <h3>{c.verdict.headline}</h3>
            {c.verdict.lines.map((ln, i) => <p key={i}>{ln}</p>)}
          </div>
          <p className="prose" style={{ marginTop: 24 }}><b style={{ fontFamily: "var(--display)", letterSpacing: "0.08em" }}>SESUDAHNYA — </b>{c.aftermath.headline}. {c.aftermath.lines.join(" ")}</p>
        </section>

        <section className="block" id="sumber">
          <h2>Sumber &amp; Riset<span>bab terakhir setiap video — wajib dibaca</span></h2>
          <div className="sources">
            {c.sources.map((s) => (
              <div className="source" key={s.url + s.label}>
                <div>
                  <h3>{s.label}</h3>
                  <div className="pub">{s.publisher} · {s.kind}</div>
                  {s.note && <p>{s.note}</p>}
                </div>
                <a className="go" href={s.url} target="_blank" rel="noreferrer" aria-label={`Buka sumber: ${s.label}`}>
                  Buka <ExternalLink size={14} style={{ verticalAlign: "-2px" }} />
                </a>
              </div>
            ))}
          </div>
          <p className="prose" style={{ marginTop: 20 }}>
            Foto-foto di halaman ini memakai lisensi terbuka Wikimedia Commons; kredit kreator &amp; lisensi
            tertera pada tiap kartu. Dalam video vertikal, kartu foto yang sama muncul inline tepat saat
            entitasnya disebut narasi, dengan kredit ringkas di kartunya dan daftar lengkap di bab SUMBER.
          </p>
        </section>
      </article>

      <section className="block">
        <h2>Kasus Terkait<span>segenre / sewaktu</span></h2>
        <div className="grid">
          {relatedCases(c).map((x) => <CaseCard key={x.slug} data={toCardData(x)} />)}
        </div>
      </section>
    </div>
  );
}
