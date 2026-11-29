import type { NextConfig } from "next";

// The whole site is exported as plain files into out/ (no server needed), so it
// can be hosted on any static host (Cloudflare Pages, Netlify, cPanel, etc.).
// Set when the site lives in a sub-folder, e.g. /ramzef-construction on GitHub Pages.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  turbopack: { root: import.meta.dirname },
  images: {
    // Photos are resized ahead of time by scripts/optimize-images.mjs.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [640, 828, 1080, 1280, 1920],
  },
};

export default nextConfig;
