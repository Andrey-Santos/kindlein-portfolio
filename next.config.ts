import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Home e bio são páginas Next.js (app/page.tsx e app/bio/page.tsx).
  rewrites: async () => ({
    beforeFiles: [],
    afterFiles: [{ source: "/sites", destination: "/sites.html" }],
    fallback: [],
  }),
  images: {
    // 75 e o padrao; 92 pros prints de sistema, que tem texto pequeno e borram
    // com compressao forte.
    qualities: [75, 80, 92],
  },
};

export default nextConfig;
