/** @type {import('next').NextConfig} */
// Output standalone hanya bila diminta (workflow build-preview di GitHub
// Actions): server produksi minimal untuk review lokal yang ringan.
// Build biasa (next build lokal/CI render) tidak berubah perilakunya.
const nextConfig = {
  output: process.env.NEXT_OUTPUT_STANDALONE === "1" ? "standalone" : undefined,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "upload.wikimedia.org" }],
  },
};
export default nextConfig;
