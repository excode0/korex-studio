import type { Metadata } from "next";
import { DM_Serif_Display, IBM_Plex_Mono, Inter, Manrope } from "next/font/google";
import Link from "next/link";
import "./globals.css";

/* korex production typography (brief §3) — jalur web; jalur render memakai @remotion/google-fonts di scenes.tsx */
const display = Manrope({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-display",
  display: "swap",
});
const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});
const serif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KOREX Studio — 540 Konten dalam 3 Channel",
  description:
    "Studio konten vertikal 9:16 (Next.js + Remotion) dalam tiga channel: TimeNull (noir berkas kasus), Korex (fakta unik & sains), dan EXCODE (cara kerja teknologi) — riset teratribusi, foto arsip nyata sinkron narasi, dan bab sumber di akhir setiap video.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <header className="site-head">
          <div className="wrap row">
            <Link href="/" className="brand" aria-label="KOREX Studio — beranda">
              <b>KOREX<span>·</span>STUDIO</b>
              <small>3 Channel · 540 Konten</small>
            </Link>
            <nav className="site-nav" aria-label="Navigasi utama">
              <Link href="/timenull">TimeNull</Link>
              <Link href="/korex">Korex</Link>
              <Link href="/excode">EXCODE</Link>
              <Link href="/sources">Semua Sumber</Link>
              <Link href="/readiness">Kesiapan</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-foot">
          <div className="wrap row">
            <p>
              Setiap cerita dirangkum dari putusan pengadilan, dakwaan, dan pemberitaan yang tertera
              pada bab terakhir video &amp; halaman kasusnya. Klaim yang diperdebatkan selalu kami sebut
              sebagai klaim — bukan fakta vonis. Siapa pun yang belum divonis inkrah berhak atas
              praduga tak bersalah.
            </p>
            <p>
              Foto arsip berasal dari Wikimedia Commons berlisensi jelas; kredit &amp; lisensi dicantumkan
              per foto. Status hukum dapat berubah — verifikasi ke putusan resmi sebelum dipublikasikan.
            </p>
            <p className="fine">KOREX Studio © {new Date().getFullYear()} · Next.js + Remotion · Konten edukasi &amp; jurnalistik, bukan vonis pengadilan.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
