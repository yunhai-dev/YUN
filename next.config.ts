import type { NextConfig } from "next";
import { writeContentCatalog } from "./data/content-catalog.build";

writeContentCatalog();

const nextConfig: NextConfig = {
  redirects() {
    return [{ source: "/contact", destination: "/contacts", permanent: true }];
  },
  compiler: {
    styledComponents: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
