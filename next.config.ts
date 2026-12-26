import type { NextConfig } from "next";
import { siteBasePath } from "./src/lib/site-path";

const nextConfig: NextConfig = {
  output: "export",
  basePath: siteBasePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
