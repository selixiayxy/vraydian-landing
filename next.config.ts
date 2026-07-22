import type { NextConfig } from "next";

const isPages = process.env.GH_PAGES === "true";
const repo = "vraydian-landing";
const basePath = isPages ? `/${repo}` : "";

const nextConfig: NextConfig = {
  ...(isPages && {
    output: "export",
    basePath,
    assetPrefix: `${basePath}/`,
    trailingSlash: true,
  }),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: { unoptimized: true },
};

export default nextConfig;
