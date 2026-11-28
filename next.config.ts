import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The dev overlay badge is not part of the site; keep review captures clean.
  devIndicators: false,
  // Next marks the prerendered page s-maxage=1y, which Cloudflare never applies to a
  // Worker response and browsers ignore; revalidate each visit so a deploy shows at once.
  async headers() {
    return [{ source: "/", headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }] }];
  },
  // The site is one page now; the old section routes point at their anchors.
  async redirects() {
    return [
      { source: "/experience", destination: "/#work", permanent: true },
      { source: "/projects", destination: "/#projects", permanent: true },
      { source: "/education", destination: "/#school", permanent: true },
    ];
  },
};

export default nextConfig;
