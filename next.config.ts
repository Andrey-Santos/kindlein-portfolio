import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Mantém as URLs e o restante do portfólio Next.js; a nova home e a bio
  // usam a mesma versão estática testada, com arquivos locais compartilhados.
  rewrites: async () => ({
    beforeFiles: [
      { source: "/", destination: "/nova-home-assets/index.html" },
      { source: "/bio", destination: "/nova-home-assets/bio.html" },
    ],
    afterFiles: [{ source: "/sites", destination: "/sites.html" }],
    fallback: [],
  }),
  images: {
    // 75 e o padrao; 92 pros prints de sistema, que tem texto pequeno e borram
    // com compressao forte.
    qualities: [75, 92],
  },
};

export default nextConfig;
