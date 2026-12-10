import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // The AI offering page was renamed from "Agentic SDLC" to DX AI.
    return [{ source: "/agentic-sdlc", destination: "/dx-ai", permanent: true }];
  },
};

export default nextConfig;
