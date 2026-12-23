import type { NextConfig } from "next";
import { SOURCE } from "./src/lib/articles";

// NEXT_OUTPUT=export builds a static copy of the site (used to deploy it on
// Wirl itself). The API route is excluded from that build by the export script.
// The docs live at docs.wirl.dev; old links to /docs go there.
const nextConfig: NextConfig =
  process.env.NEXT_OUTPUT === 'export'
    ? { output: 'export', images: { unoptimized: true } }
    : {
        // The blog's images are kept with its articles. They are served from our own
        // address, so search engines count them as this site's.
        async rewrites() {
          return [{ source: '/blog/images/:file', destination: `${new URL(SOURCE).origin}/images/:file` }];
        },
        async redirects() {
          return [{ source: '/docs/:path*', destination: 'https://docs.wirl.dev/:path*', permanent: true }];
        },
      };

export default nextConfig;
