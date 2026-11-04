import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pagina estatica entregue sem alteracao em public/sites.html.
  rewrites: async () => [{ source: "/sites", destination: "/sites.html" }],
  images: {
    // 75 e o padrao; 92 pros prints de sistema, que tem texto pequeno e borram
    // com compressao forte.
    qualities: [75, 92],
  },
};

export default nextConfig;
