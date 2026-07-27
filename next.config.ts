import type { NextConfig } from "next";

// Static export is always emitted so any static host (Cloudflare Pages,
// GitHub Pages, Netlify, S3, …) can serve the `out/` directory.
// GH_PAGES=true additionally applies the repo-name basePath because the
// GitHub Pages URL lives at /vraydian-landing/. A custom domain at the
// root of the site (Cloudflare Pages, or GH Pages with a CNAME) must
// build WITHOUT that flag so links and assets resolve at /.
const isGhPages = process.env.GH_PAGES === "true";
const repo = "vraydian-landing";
const basePath = isGhPages ? `/${repo}` : "";

const nextConfig: NextConfig = {
  output: "export",
  ...(isGhPages && {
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
