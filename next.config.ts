import type { NextConfig } from "next";

// Base path for GitHub Pages project sites (served at /<repo>/). Set via the
// deploy workflow; empty for local dev so the site runs at the root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  // Static HTML export → deployable to GitHub Pages (no server required).
  output: "export",
  basePath,
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  // Hide the Next.js dev-tools indicator (the "N" badge) in development.
  devIndicators: false,
  images: {
    // GitHub Pages has no image-optimization server.
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
