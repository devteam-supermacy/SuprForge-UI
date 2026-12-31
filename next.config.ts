import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ["@solonomous/solonomous-supr-ui"],
  outputFileTracingRoot: __dirname,
  // the gallery reads the kit's folders when a page is asked for, as every page depends on the chosen design
  outputFileTracingIncludes: {
    "/*": [
      "./pnpm-workspace.yaml",
      "./packages/solonomous-supr-ui/src/components/*",
      "./packages/solonomous-supr-ui/src/compositions/*",
    ],
  },
  turbopack: {
    root: __dirname,
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
}

export default nextConfig
