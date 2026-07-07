import type { NextConfig } from "next";

// GitHub Pages serves the site under /nova-x1/ — prefix _next assets in
// production builds only so local dev keeps working at the root.
const nextConfig: NextConfig = {
  output: "export",
  assetPrefix: process.env.NODE_ENV === "production" ? "/nova-x1" : undefined,
};

export default nextConfig;
