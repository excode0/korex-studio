"use client";

import { useMemo, useState } from "react";
import type { CaseStatus, SubGenre } from "@/content/types";
import type { CardData } from "@/lib/card-data";
import { STATUS_LABEL, SUBGENRE_LABEL } from "@/lib/labels";
import { CaseCard } from "./CaseCard";

let playerWarmed = false;
function warmPlayerChunk() {
  if (playerWarmed) return;
  playerWarmed = true;
  void import("@/components/player/VerticalPlayer");
}

const REGIONS = ["Semua", "Indonesia", "Dunia"] as const;
const STATUSES: Array<CaseStatus | "semua"> = ["semua", "vonis-inkrah", "berjalan", "belum-terpecahkan", "historis"];
const GENRES = Object.keys(SUBGENRE_LABEL) as SubGenre[];

export function Catalog({ cases }: { cases: CardData[] }) {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("Semua");
  const [status, setStatus] = useState<(typeof STATUSES)[number]>("semua");
  const [genre, setGenre] = useState<SubGenre | "semua">("semua");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return cases.filter((c) => {
      if (region !== "Semua" && c.region !== region) return false;
      if (status !== "semua" && c.status !== status) return false;
      if (genre !== "semua" && c.subGenre !== genre) return false;
      if (needle && !c.searchText.includes(needle)) return false;
      return true;
    });
  }, [cases, q, region, status, genre]);

  return (
    <>
      <div className="filters" role="search">
        <input
          type="search" value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="Cari kasus, nama, atau tempat… mis. Sambo, Bali, Kanjuruhan"
          aria-label="Cari kasus"
        />
        <select value={genre} onChange={(e) => setGenre(e.target.value as SubGenre | "semua")} aria-label="Filter jenis kejahatan">
          <option value="semua">Semua jenis</option>
          {GENRES.map((g) => <option key={g} value={g}>{SUBGENRE_LABEL[g]}</option>)}
        </select>
      </div>
      <div className="chiprow" aria-label="Filter wilayah">
        {REGIONS.map((r) => (
          <button key={r} type="button" className="chip" aria-pressed={region === r} onClick={() => setRegion(r)}>
            {r} {r === "Semua" ? `(${cases.length})` : `(${cases.filter((c) => c.region === r).length})`}
          </button>
        ))}
        <span style={{ width: 10 }} />
        {STATUSES.map((s) => (
          <button key={s} type="button" className="chip" aria-pressed={status === s} onClick={() => setStatus(s)}>
            {s === "semua" ? "Semua status" : STATUS_LABEL[s]}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <div className="empty">Tidak ada kasus yang cocok. Longgarkan filter atau kata pencarian.</div>
      ) : (
        <div className="grid">
          {filtered.map((c) => (
            <div key={c.slug} onMouseEnter={warmPlayerChunk} onFocus={warmPlayerChunk}>
              <CaseCard data={c} />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
