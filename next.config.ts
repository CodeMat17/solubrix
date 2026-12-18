import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  async redirects() {
    return [
      // The AI solution used to live at /solutions/ai-employee.
      { source: "/solutions/ai-employee", destination: "/solutions/ai-agents", permanent: true },
    ];
  },
  partialPrefetching: true,
  images: {
    // AVIF first: about half the size of WebP for photos.
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

// Makes Cloudflare bindings (getCloudflareContext) available under `next dev`.
initOpenNextCloudflareForDev();
