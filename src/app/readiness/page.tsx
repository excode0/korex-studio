import { computeReadiness } from "@/lib/readiness";
import { ReadinessTable } from "@/components/studio/ReadinessTable";

export const metadata = { title: "Kesiapan Konten — KOREX Studio" };

export default function ReadinessPage() {
  const rows = computeReadiness();
  const ready = rows.filter((r) => r.ready).length;
  const voMissing = rows.filter((r) => r.issues.some((i) => i.startsWith("VO"))).length;
  const fotoKosong = rows.filter((r) => r.issues.includes("foto kosong")).length;
  const imporRusak = rows.filter((r) => r.brokenImports.length > 0).length;
  const durasiLebih = rows.filter((r) => r.issues.some((i) => i.startsWith("durasi"))).length;

  return (
    <div className="wrap">
      <section className="hero">
        <span className="kicker">Audit kelengkapan · {rows.length} konten</span>
        <h1>Kesiapan <em>konten.</em></h1>
        <p className="lede">
          Diperiksa langsung dari berkas: VO lengkap per unit, foto subjek terpasang, impor komponen utuh,
          backsound terdaftar, durasi ≤180 detik (pengecualian historis Sambo).
        </p>
        <div className="stats" aria-label="Ringkasan kesiapan">
          <div><b>{ready}</b><span>Siap tanpa masalah</span></div>
          <div><b>{voMissing}</b><span>VO kurang</span></div>
          <div><b>{fotoKosong}</b><span>Foto kosong</span></div>
          <div><b>{imporRusak}</b><span>Impor rusak</span></div>
          <div><b>{durasiLebih}</b><span>Durasi &gt;180s</span></div>
        </div>
      </section>
      <section>
        <ReadinessTable rows={rows} />
      </section>
    </div>
  );
}
