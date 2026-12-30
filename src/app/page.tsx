import Link from "next/link";
import { CHANNEL_IDS, CHANNEL_META, casesByChannel, channelStats, stats } from "@/lib/cases";
import { CaseCard } from "@/components/studio/CaseCard";
import { toCardData } from "@/lib/card-data";
import { formatDay } from "@/lib/story";

const PREVIEW_PER_CHANNEL = 9;

export default function HomePage() {
  const s = stats();
  return (
    <div className="wrap">
      <section className="hero">
        <span className="kicker">3 channel · {formatDay(s.cases)} konten · {formatDay(s.photos)} foto arsip · {formatDay(s.sources)} sumber</span>
        <h1>Tiga channel,<br /><em>diriset tuntas.</em></h1>
        <p className="lede">
          Mesin konten vertikal KOREX memproduksi tiga channel terisolasi:{" "}
          <Link href="/timenull" style={{ color: "var(--brass)", textDecoration: "underline", textUnderlineOffset: 4 }}>TimeNull</Link>{" "}
          untuk noir berkas kasus,{" "}
          <Link href="/korex" style={{ color: "var(--brass)", textDecoration: "underline", textUnderlineOffset: 4 }}>Korex</Link>{" "}
          untuk fakta unik dan sains, dan{" "}
          <Link href="/excode" style={{ color: "var(--brass)", textDecoration: "underline", textUnderlineOffset: 4 }}>EXCODE</Link>{" "}
          untuk cara kerja teknologi. Setiap video ditutup bab <b>SUMBER &amp; RISET</b> yang tidak bisa dilewati.
        </p>
        <div className="stats" aria-label="Statistik katalog per channel">
          <div><b>{s.cases}</b><span>Konten total</span></div>
          {CHANNEL_IDS.map((ch) => (
            <div key={ch}>
              <b>{channelStats(ch).cases}</b>
              <span>{CHANNEL_META[ch].label}</span>
            </div>
          ))}
        </div>
      </section>

      {CHANNEL_IDS.map((ch) => {
        const meta = CHANNEL_META[ch];
        const all = casesByChannel(ch);
        return (
          <section key={ch} id={ch} className="channel-section">
            <div className="catalog-head">
              <h2>{meta.label}</h2>
              <p>{meta.tagline} — {formatDay(all.length)} konten</p>
            </div>
            <p className="channel-desc">{meta.description}</p>
            <div className="grid">
              {all.slice(0, PREVIEW_PER_CHANNEL).map((c) => <CaseCard key={c.slug} data={toCardData(c)} />)}
            </div>
            <p className="channel-more">
              <Link href={`/${ch}`}>Lihat semua {formatDay(all.length)} konten {meta.label} →</Link>
            </p>
          </section>
        );
      })}
    </div>
  );
}
