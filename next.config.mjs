/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  trailingSlash: true,
  // Domain migration: every page on the old vercel.app host redirects
  // permanently to the same path on cryptoscopia.com.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "crypto-rb-scanner.vercel.app" }],
        destination: "https://cryptoscopia.com/:path*",
        permanent: true,
      },
      {
        source: "/blog/best-funding-rate-opportunities",
        destination: "/guides/funding-rate-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/best-pairs-triangular-arbitrage",
        destination: "/guides/triangular-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/cex-vs-dex-arbitrage-guide",
        destination: "/guides/cex-vs-dex-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/cross-exchange-arbitrage-guide",
        destination: "/guides/cross-exchange-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/dex-vs-cex-2026",
        destination: "/guides/cex-vs-dex-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/funding-arbitrage-advanced",
        destination: "/guides/funding-rate-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/funding-arbitrage-capital-needed",
        destination: "/guides/funding-rate-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/funding-arbitrage-vs-staking",
        destination: "/guides/funding-rate-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/funding-costs-capital",
        destination: "/guides/funding-rate-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/funding-rate-history-analysis",
        destination: "/guides/funding-rate-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/funding-rate-risks",
        destination: "/guides/funding-rate-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/funding-rate-sentiment",
        destination: "/guides/funding-rate-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/funding-sentiment-combo",
        destination: "/guides/funding-rate-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/funding-vs-basis-trade",
        destination: "/guides/funding-rate-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/is-crypto-arbitrage-profitable-2026",
        destination: "/blog/is-crypto-arbitrage-profitable/",
        permanent: true,
      },
      {
        source: "/blog/perp-funding-interval-timing-2026",
        destination: "/guides/funding-rate-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/perp-funding-rate-clamp-mechanism-2026",
        destination: "/guides/funding-rate-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/triangular-arbitrage-2026-viability",
        destination: "/guides/triangular-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/triangular-arbitrage-binance",
        destination: "/guides/triangular-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/triangular-arbitrage-bots",
        destination: "/guides/triangular-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/triangular-arbitrage-profit-calculator",
        destination: "/guides/triangular-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/triangular-arbitrage-risks",
        destination: "/guides/triangular-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/triangular-vs-cross-exchange",
        destination: "/guides/triangular-arbitrage/",
        permanent: true,
      },
      {
        source: "/blog/what-is-crypto-arbitrage-2026",
        destination: "/blog/what-is-crypto-arbitrage/",
        permanent: true,
      },
    ];
  },
  // Baseline security headers on every response.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests",
          },
        ],
      },
    ];
  },
  // /app WIRING — LIVE since 2026-10-28 (deployment dpl_HeimZaCw).
  // Serves the CryptoScanner app (cryptoscanner-tan.vercel.app) from
  // cryptoscopia.com/app while keeping the Next site's own API routes
  // (/api/app-session, /api/access, /api/admin/*) untouched: only the
  // scanner's own API paths are proxied. beforeFiles so it wins over
  // the old /app shell route.
  // The app's HTML references its files with ROOT-absolute paths
  // (/assets/*, /manifest.webmanifest, icons), so those must be proxied
  // too — without them the bundle 404s and /app shows a black screen
  // (found 2026-10-28 22:33 PKT). /sw.js is deliberately NOT proxied:
  // apex /sw.js is the kill-switch (see public/sw.js).
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/app", destination: "https://cryptoscanner-tan.vercel.app/" },
        {
          source: "/app/:path*",
          destination: "https://cryptoscanner-tan.vercel.app/:path*",
        },
        {
          source: "/assets/:path*",
          destination: "https://cryptoscanner-tan.vercel.app/assets/:path*",
        },
        {
          source: "/manifest.webmanifest",
          destination: "https://cryptoscanner-tan.vercel.app/manifest.webmanifest",
        },
        {
          source: "/apple-touch-icon.png",
          destination: "https://cryptoscanner-tan.vercel.app/apple-touch-icon.png",
        },
        {
          source: "/icon.svg",
          destination: "https://cryptoscanner-tan.vercel.app/icon.svg",
        },
        {
          source: "/pwa-192x192.png",
          destination: "https://cryptoscanner-tan.vercel.app/pwa-192x192.png",
        },
        {
          source: "/pwa-512x512.png",
          destination: "https://cryptoscanner-tan.vercel.app/pwa-512x512.png",
        },
        {
          source: "/pwa-maskable-512x512.png",
          destination:
            "https://cryptoscanner-tan.vercel.app/pwa-maskable-512x512.png",
        },
        {
          source: "/api/exchanges",
          destination: "https://cryptoscanner-tan.vercel.app/api/exchanges",
        },
        {
          source: "/api/batch",
          destination: "https://cryptoscanner-tan.vercel.app/api/batch",
        },
        {
          source: "/api/arbitrage",
          destination: "https://cryptoscanner-tan.vercel.app/api/arbitrage",
        },
        {
          source: "/api/cex-dex-arbitrage",
          destination:
            "https://cryptoscanner-tan.vercel.app/api/cex-dex-arbitrage",
        },
        {
          source: "/api/scan",
          destination: "https://cryptoscanner-tan.vercel.app/api/scan",
        },
        {
          source: "/api/exchange-spreads",
          destination: "https://cryptoscanner-tan.vercel.app/api/exchange-spreads",
        },
        {
          source: "/api/movers",
          destination: "https://cryptoscanner-tan.vercel.app/api/movers",
        },
        {
          source: "/api/symbol/:path*",
          destination: "https://cryptoscanner-tan.vercel.app/api/symbol/:path*",
        },
      ],
    };
  },
  images: {
    // 384 added to the default deviceSizes: the homepage carousel renders
    // at 322 CSS px, so on DPR-1 (desktop) the browser can now pick a
    // 384w image instead of jumping straight to 640w. Mobile (DPR > 1)
    // still picks 640w, unchanged. No other next/image usage is affected
    // in a way that hurts: smaller candidates are only chosen when the
    // rendered size calls for them.
    deviceSizes: [384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    remotePatterns: [
      { protocol: "https", hostname: "**.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
};

export default nextConfig;
