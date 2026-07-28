import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Was a static export; now a server app (DB, auth, uploads).
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    // Document uploads flow through server actions.
    serverActions: { bodySizeLimit: "12mb" },
  },
};

export default nextConfig;
