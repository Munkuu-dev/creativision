import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    turbopackPluginRuntimeStrategy: "forceWorkerThreads",
    serverActions: {
      // Admin uploads: 4 images (≤10 MB each) + manual PDF (≤50 MB) + form overhead.
      bodySizeLimit: "95mb",
    },
  },
};

export default nextConfig;
