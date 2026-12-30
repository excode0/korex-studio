import type { RealAsset } from "@/content/types";

type Props = {
  asset: Omit<RealAsset, "kind"> & { role?: string };
  showRole?: boolean;
};

/** Kartu aset: foto nyata berduotone + kredit; bila foto belum ada, kartu ilustrasi berkode warna yang jujur. */
export function AssetCard({ asset, showRole }: Props) {
  return (
    <figure className="person">
      <div className="ph" style={{ borderTop: `10px solid ${asset.color}` }}>
        {asset.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={asset.imageUrl} alt={asset.label} loading="lazy" className="duotone" />
        ) : (
          <div className="nophoto">Ilustrasi berkode warna<br />{asset.label}</div>
        )}
      </div>
      <div className="bd" style={{ borderTopColor: asset.color }}>
        <h3>{asset.label}</h3>
        {showRole && asset.role && (
          <div className="role" style={{ color: asset.color }}>{asset.role}</div>
        )}
        <p>{asset.caption}</p>
        <p className="creditline">
          {asset.imageUrl ? (
            <>
              Foto: {asset.credit ?? "Wikimedia Commons"}{asset.license ? ` · ${asset.license}` : ""} ·{" "}
              <a href={asset.sourceUrl} target="_blank" rel="noreferrer">halaman sumber foto ↗</a>
            </>
          ) : (
            <>Foto arsip berlisensi belum tersedia untuk tokoh ini — ilustrasi tidak menggantikan wajah aslinya.</>
          )}
        </p>
      </div>
    </figure>
  );
}
