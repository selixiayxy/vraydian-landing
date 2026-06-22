import type { NextConfig } from "next";

const isPages = process.env.GH_PAGES === "true";
const repo = "vraydian-landing";

const nextConfig: NextConfig = {
  ...(isPages && {
    output: "export",
    basePath: `/${repo}`,
    assetPrefix: `/${repo}/`,
    trailingSlash: true,
  }),
  images: { unoptimized: true },
};

export default nextConfig;
