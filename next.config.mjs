/**
 * Plain JavaScript rather than TypeScript: Hostinger's shared hosting runs an
 * old glibc, so Next cannot load its native SWC binary there and falls back to
 * the WebAssembly build, which cannot compile a TypeScript config file.
 *
 * @type {import("next").NextConfig}
 */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  trailingSlash: true,
  poweredByHeader: false,
  experimental: {
    // Ships the (small, Tailwind) stylesheet inside the HTML instead of as a
    // separate render-blocking request.
    inlineCss: true,
    // Keeps `next build` from stopping to recommend a security upgrade that
    // has already been applied.
    agentUpgrade: "security",
    // The WordPress API shares a small shared-hosting server (and its database
    // connection limit) with this build. At the default 44 workers it answered
    // part of the prerender burst with HTTP 500, so keep the build gentle.
    cpus: 2,
    staticGenerationMaxConcurrency: 2,
    staticGenerationRetryCount: 3,
  },
  /**
   * The WordPress site this one replaces was built on an off-the-shelf theme and
   * carried its demo pages and demo shop into Google's index. These send the
   * handful of URLs that were actually indexed to their nearest equivalent here,
   * so no one following an old link or search result lands on a 404.
   */
  async redirects() {
    const to = (source, destination) => ({ source, destination, permanent: true });
    return [
      to("/about-us", "/company/about/"),
      to("/our-team", "/company/about/"),
      to("/testimonial", "/case-studies/"),
      to("/faqs-page", "/resources/faqs/"),
      to("/services", "/"),
      to("/home-02", "/"),
      to("/shop", "/"),
      to("/product/:slug", "/"),
      to("/influencer-marketing-trends-2023-what-you-need-know", "/blog/"),
      // Two LinkedIn case studies were folded into the four-account one, because
      // both were slices of the same campaigns reported twice.
      to("/case-studies/linkedin-217-sales-calls-72-days", "/case-studies/linkedin-outbound-four-campaigns/"),
      to("/case-studies/linkedin-33-meetings-58-days", "/case-studies/linkedin-outbound-four-campaigns/"),
      // The jewellery and diamond ERP was renamed from eheera to eRatna in
      // November 2026, which moved its product page.
      to("/products/eheera", "/products/eratna/"),
      // www and non-www were being served as two separate sites, so every
      // ranking signal was split between them. www is the duplicate.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.sndigitalsolns.com" }],
        destination: "https://sndigitalsolns.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // The site is HTTPS-only and redirects HTTP already; this tells the
          // browser to skip the insecure first request next time.
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
        ],
      },
    ];
  },
};

export default nextConfig;
