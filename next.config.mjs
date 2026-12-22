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
      // Pre-Next static-site URLs still known to Google (404 today);
      // destinations verified live. /terms(.html) deliberately absent:
      // terms.html is an unreviewed template, not real legal text.
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about/", permanent: true },
      { source: "/privacy.html", destination: "/privacy/", permanent: true },
      { source: "/learn.html", destination: "/blog/", permanent: true },
      { source: "/learn-what-is-crypto-arbitrage.html", destination: "/blog/what-is-crypto-arbitrage/", permanent: true },
      { source: "/learn-crypto-arbitrage-risks.html", destination: "/blog/crypto-arbitrage-risks/", permanent: true },
      { source: "/learn-arbitrage-fees-slippage-transfer-time.html", destination: "/guides/cross-exchange-arbitrage/", permanent: true },
      { source: "/strategies.html", destination: "/guides/", permanent: true },
      { source: "/strategy-cross-exchange-arbitrage.html", destination: "/guides/cross-exchange-arbitrage/", permanent: true },
      { source: "/strategy-triangular-arbitrage.html", destination: "/guides/triangular-arbitrage/", permanent: true },
      { source: "/strategy-funding-rate-arbitrage.html", destination: "/guides/funding-rate-arbitrage/", permanent: true },
      { source: "/strategy-cex-vs-dex-arbitrage.html", destination: "/guides/cex-vs-dex-arbitrage/", permanent: true },
      { source: "/features.html", destination: "/", permanent: true },
      { source: "/features", destination: "/", permanent: true },
      { source: "/how-it-works.html", destination: "/guides/", permanent: true },
      { source: "/how-it-works", destination: "/guides/", permanent: true },
      { source: "/faq.html", destination: "/", permanent: true },
      { source: "/faq", destination: "/", permanent: true },
      { source: "/contact.html", destination: "/about/", permanent: true },
      { source: "/contact", destination: "/about/", permanent: true },
      { source: "/paper-trading-bot.html", destination: "/", permanent: true },
      { source: "/paper-trading-bot", destination: "/", permanent: true },
      { source: "/risk-disclosure.html", destination: "/", permanent: true },
      { source: "/risk-disclosure", destination: "/", permanent: true },
      { source: "/learn", destination: "/blog/", permanent: true },
      { source: "/strategies", destination: "/guides/", permanent: true },
      // Old long-slug blog URLs in GSC Not found (404) 2026-12-18;
      // each destination is the closest live post, verified 200.
      // One source form is enough: Next matches redirect rules with
      // or without the final slash (verified live on existing rules).
      { source: "/blog/binance-arbitrage-guide-how-to-profit-from-price-differences", destination: "/blog/binance-arbitrage-guide/", permanent: true },
      { source: "/blog/bitcoin-arbitrage-strategies-profit-from-btc-price-gaps", destination: "/blog/bitcoin-arbitrage-guide/", permanent: true },
      { source: "/blog/bybit-arbitrage-guide-trading-strategies-and-tips", destination: "/blog/bybit-arbitrage-guide/", permanent: true },
      { source: "/blog/coinbase-arbitrage-guide-beginner-friendly-strategies", destination: "/blog/coinbase-arbitrage-guide/", permanent: true },
      { source: "/blog/crypto-arbitrage-bots-automate-your-trading-profits", destination: "/blog/crypto-arbitrage-bots-guide/", permanent: true },
      { source: "/blog/crypto-arbitrage-explained-how-it-works-in-2025", destination: "/blog/how-crypto-arbitrage-works/", permanent: true },
      { source: "/blog/crypto-arbitrage-risks-what-every-trader-should-know", destination: "/blog/crypto-arbitrage-risks/", permanent: true },
      { source: "/blog/crypto-arbitrage-strategies-for-beginners-2025-guide", destination: "/blog/start-crypto-arbitrage-2026/", permanent: true },
      { source: "/blog/crypto-arbitrage-tax-implications-what-you-need-to-know", destination: "/blog/tax-as-arbitrage-cost/", permanent: true },
      { source: "/blog/crypto-arbitrage-tools-best-platforms-for-traders", destination: "/blog/arbitrage-scanners-compared/", permanent: true },
      { source: "/blog/crypto-arbitrage-vs-day-trading-which-is-better", destination: "/blog/crypto-arbitrage-vs-day-trading/", permanent: true },
      { source: "/blog/crypto-triangular-arbitrage-step-by-step-guide", destination: "/blog/triangular-arbitrage-guide/", permanent: true },
      { source: "/blog/defi-arbitrage-opportunities-in-decentralized-finance", destination: "/blog/defi-arbitrage-guide/", permanent: true },
      { source: "/blog/futures-arbitrage-strategies-for-crypto-traders", destination: "/blog/spot-futures-arbitrage-guide/", permanent: true },
      { source: "/blog/how-to-start-crypto-arbitrage-with-100-dollars", destination: "/blog/crypto-arbitrage-minimum-capital/", permanent: true },
      { source: "/blog/stablecoin-arbitrage-low-risk-crypto-profits", destination: "/blog/stablecoin-arbitrage-guide/", permanent: true },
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
      // GSC 404 validation failed 2026-12-19: old root slugs -> closest live page.
      { source: "/what-is-a-nft-explained-like-youre-5", destination: "/blog/nft-marketplaces-compared-2026/", permanent: true },
      { source: "/how-to-use-metamask-safely-in-2025", destination: "/blog/hardware-wallets-guide/", permanent: true },
      { source: "/is-bitcoin-legal-in-my-country-find-out-here", destination: "/blog/", permanent: true },
      { source: "/is-bitcoin-legal-in-my-country", destination: "/blog/", permanent: true },
      { source: "/how-to-use-metamask-safely", destination: "/blog/hardware-wallets-guide/", permanent: true },
      { source: "/learn-crypto-basics", destination: "/guides/", permanent: true },
      { source: "/beginners-guide-to-cryptocurrency", destination: "/guides/", permanent: true },
      { source: "/buy-bitcoin-safely", destination: "/blog/best-exchanges-beginners-2026/", permanent: true },
      { source: "/crypto-safety-tips", destination: "/blog/hardware-wallets-guide/", permanent: true },
      { source: "/top-crypto-wallets", destination: "/blog/hardware-wallets-guide/", permanent: true },
      { source: "/what-is-cryptocurrency", destination: "/guides/", permanent: true },
      { source: "/how-to-buy-ethereum", destination: "/blog/best-exchanges-beginners-2026/", permanent: true },
      { source: "/is-bitcoin-a-good-investment", destination: "/blog/", permanent: true },
      { source: "/what-is-an-nft", destination: "/blog/nft-marketplaces-compared-2026/", permanent: true },
      { source: "/crypto-glossary", destination: "/glossary/", permanent: true },
      { source: "/blog/is-bitcoin-a-good-investment", destination: "/blog/", permanent: true },
      { source: "/blog/how-to-use-metamask-safely", destination: "/blog/hardware-wallets-guide/", permanent: true },
      // GSC Not found (404) examples 2026-12-22: deleted news slugs -> closest live page (sitemap-verified).
      { source: "/blog/quantum-vulnerable-bitcoin-coins-2026", destination: "/blog/crypto-arbitrage-risks/", permanent: true },
      { source: "/blog/fee-tiers-explained", destination: "/blog/reducing-arbitrage-fees/", permanent: true },
      { source: "/blog/us-crypto-401k-retirement-2026", destination: "/blog/usa-crypto-arbitrage-guide/", permanent: true },
      { source: "/blog/options-vs-futures-which-2026", destination: "/blog/spot-futures-arbitrage-guide/", permanent: true },
      { source: "/blog/tax-loss-harvesting-deadline-2026", destination: "/blog/tax-as-arbitrage-cost/", permanent: true },
      { source: "/blog/fed-december-rate-cut-decision-2026", destination: "/blog/news-trading-arbitrage/", permanent: true },
      { source: "/blog/fomc-december-9-10-live-preview-2026", destination: "/blog/news-trading-arbitrage/", permanent: true },
      { source: "/blog/crypto-tax-reporting-guide-2026", destination: "/blog/tax-as-arbitrage-cost/", permanent: true },
      { source: "/blog/white-house-crypto-roundtable-2026", destination: "/blog/regulatory-risk-arbitrage/", permanent: true },
      { source: "/blog/ethereum-staking-etf-approval-2026", destination: "/blog/liquid-staking-arbitrage/", permanent: true },
      { source: "/blog/bitcoin-holds-81000-flat-october-18-2026", destination: "/blog/bitcoin-arbitrage-guide/", permanent: true },
      { source: "/blog/longevity-trading-career", destination: "/blog/trading-psychology-arbitrage/", permanent: true },
      { source: "/blog/genius-act-explained-traders-2026", destination: "/blog/regulatory-risk-arbitrage/", permanent: true },
      { source: "/blog/fomc-october-28-countdown-quiet-period-2026", destination: "/blog/news-trading-arbitrage/", permanent: true },
      { source: "/blog/volatility-arbitrage-impact", destination: "/blog/volatility-arbitrage-crypto/", permanent: true },
      { source: "/blog/downtober-back-to-back-losing-octobers-2026", destination: "/blog/arbitrage-drawdowns/", permanent: true },
      { source: "/blog/exchanges-by-country", destination: "/blog/choosing-arbitrage-exchanges/", permanent: true },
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
