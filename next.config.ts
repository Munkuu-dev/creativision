import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    turbopackPluginRuntimeStrategy: "forceWorkerThreads",
    serverActions: {
      // Admin uploads: image (≤10 MB) + manual PDF (≤50 MB) + form overhead.
      bodySizeLimit: "62mb",
    },
  },
};

export default nextConfig;
