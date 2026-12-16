import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages (xshcbd3141.github.io/shuangmangshi).
  output: "export",
  basePath: "/shuangmangshi",
  images: { unoptimized: true },
};

export default nextConfig;
