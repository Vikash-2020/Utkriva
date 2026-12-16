import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  pageExtensions: ["ts", "tsx", "md", "mdx"],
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
    // Keep links to the old site's URLs working.
    return [
      { source: "/clients", destination: "/proof", permanent: true },
      { source: "/achievements", destination: "/proof", permanent: true },
    ];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
