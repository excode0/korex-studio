// Stub loader agar tsx (export-manifests) dapat melewati impor aset biner
// (.jpg/.png/.mp4) dari footage.tsx konten. Hanya untuk proses ekspor manifest;
// imej asli tidak pernah dibaca sebagai JS. Dimuat via NODE_OPTIONS=--require.
for (const ext of [".jpg", ".jpeg", ".png", ".webp", ".mp4", ".webm", ".mp3"]) {
  require.extensions[ext] = (mod) => { mod.exports = ""; };
}
