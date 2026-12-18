import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import TrialCta from "@/app/components/TrialCta";
import { Breadcrumbs, faqJsonLd } from "@/app/components/Seo";
import { EXCHANGE_COUNT } from "@/lib/site";
import { pairs } from "@/lib/pairs";
import { guides } from "@/lib/guides";
import LiveSpreads from "./LiveSpreads";

export const metadata: Metadata = {
  title: "Live Crypto Arbitrage Spreads Today — Free Scanner Preview",
  description:
    "Live crypto arbitrage spreads right now across Binance, Bybit, OKX, KuCoin and Gate.io: buy/sell exchanges, gross spread and estimated net after fees, refreshed every minute. Free, no sign-up.",
  alternates: { canonical: "/live/" },
  openGraph: {
    type: "website",
    title: "Live Crypto Arbitrage Spreads — Free Preview | Cryptoscopia",
    description:
      "Free live preview: the biggest crypto price gaps between exchanges right now, with estimated net spread after fees.",
  },
};

const faqs = [
  {
    q: "What is a live crypto arbitrage spread?",
    a: "It is the percentage price difference for the same coin between two exchanges at the same moment. If a coin trades at $100 on one exchange and $101 on another, the gross spread is about 1%. Whether that gap is tradable depends on fees, slippage and transfer costs, which is why this page also estimates the net spread after typical trading fees.",
  },
  {
    q: "How often does this live spreads table update?",
    a: "The free preview refreshes about once a minute and covers the highest-volume pairs on Binance, Bybit, OKX, KuCoin and Gate.io. The full Cryptoscopia scanner tracks all exchanges in real time, because many spreads last only seconds.",
  },
  {
    q: "Is a positive spread guaranteed profit?",
    a: "No. Prices move while you trade, order books can be thin, and withdrawal or network fees can erase a small gap. Always check the live order book depth on both exchanges and calculate your net result after every cost before trading.",
  },
  {
    q: "Which exchanges are best for crypto arbitrage?",
    a: "It depends on your region, fees and the pairs you trade. Liquid pairs of large exchanges (for example Binance vs Kraken or Binance vs Bybit) offer depth and fast execution, while smaller or regional exchanges can show larger gaps with more risk. Our exchange-pair comparisons break down fees and transfer realities for each combination.",
  },
  {
    q: "Do I need accounts on both exchanges?",
    a: "For most cross-exchange arbitrage, yes. Holding pre-funded balances on both exchanges lets you buy and sell at the same time instead of waiting for a transfer, during which the spread can disappear. You also need to pass each exchange's identity checks and respect its withdrawal limits.",
  },
];

export default function LiveSpreadsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
      <Breadcrumbs items={[{ label: "Live spreads" }]} />
      {/* Header/footer come from the shared shell in app/layout.tsx. */}
      <div className="max-w-3xl">
        <p className="mb-4 inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-sm text-emerald-300">
          Free preview — live exchange data
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">
          Live crypto arbitrage spreads
        </h1>
        <p className="mt-4 text-lg text-slate-400">
          The table below compares real prices on Binance, Bybit, OKX, KuCoin
          and Gate.io right now and shows where the same coin is cheaper on one
          exchange than another — the gap arbitrage traders look for.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          <strong className="text-slate-300">Please note:</strong> this is a
          free, slightly delayed preview that refreshes about once a minute and
          covers only the highest-volume pairs on 5 exchanges. The full
          Cryptoscopia scanner tracks all {EXCHANGE_COUNT} exchanges in real time, with the
          complete opportunity list, CEX vs DEX, triangular and funding-rate
          scanning, alerts, and a paper trading bot to practice risk-free.
          Spreads move fast and can vanish before a transfer completes — a
          positive number here is never a guaranteed profit.
        </p>
      </div>

      <div className="mt-8">
        <LiveSpreads />
      </div>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-center text-2xl font-bold">What the full scanner adds</h2>
        <ul className="mx-auto mt-6 grid max-w-2xl gap-3 text-sm text-slate-300 sm:grid-cols-2">
          {[
            `All ${EXCHANGE_COUNT} exchanges in real time — not a 1-minute delayed preview`,
            "Every tradable pair, ranked by spread and profit potential",
            "CEX vs DEX, triangular and funding-rate arbitrage scanners",
            "Real-time alerts when a gap opens",
            "Paper trading bot — practice the full loop with virtual money",
            "Fee-aware profit estimates on every opportunity",
          ].map((li) => (
            <li key={li} className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden />
              {li}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-2xl font-bold">How to read this table</h2>
        <div className="mt-4 space-y-4 leading-relaxed text-slate-300">
          <p>
            Each row is one coin priced on two exchanges at the same moment.
            The <strong className="text-slate-100">buy exchange</strong> is
            where the coin is cheaper right now and the{" "}
            <strong className="text-slate-100">sell exchange</strong> is where
            it is more expensive. The{" "}
            <strong className="text-slate-100">spread</strong> is the gross
            percentage gap between those two prices, and the{" "}
            <strong className="text-slate-100">estimated net</strong> subtracts
            typical spot trading fees on both sides, so rows are ranked by the
            number that matters, not the headline gap.
          </p>
          <p>
            Before acting on any row, check three things the table cannot
            guarantee: order-book depth at your trade size (a wide spread on
            a thin book may only exist for a few dollars), withdrawal and
            network fees if you need to move coins between exchanges, and how
            fast the gap is closing. Our{" "}
            <Link href="/arbitrage-calculator/" className="text-emerald-300 underline">
              arbitrage profit calculator
            </Link>{" "}
            lets you run the full numbers, including fees and slippage, on a
            real trade idea.
          </p>
          <p>
            New to the strategy? Start with the{" "}
            <Link href="/guides/cross-exchange-arbitrage/" className="text-emerald-300 underline">
              cross-exchange arbitrage guide
            </Link>
            , then compare the specific venues you can actually use below.
          </p>
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-2xl font-bold">Arbitrage by exchange pair</h2>
        <p className="mt-3 leading-relaxed text-slate-400">
          Fees, transfer routes and execution tips for the exchange
          combinations traders use most:
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {pairs.map((p) => (
            <Link
              key={p.slug}
              href={`/arbitrage/${p.slug}/`}
              className="card hover:border-emerald-500/40"
            >
              <p className="font-semibold text-white">
                {p.a} vs {p.b} arbitrage
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Live spreads, fees and how to trade the gap →
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-2xl font-bold">Learn the strategies behind the spreads</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {guides.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}/`}
              className="card hover:border-emerald-500/40"
            >
              <p className="font-semibold text-white">{g.title}</p>
              <p className="mt-1 text-sm text-slate-400">{g.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-2xl font-bold">Live spreads — frequently asked questions</h2>
        <div className="mt-4 space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-4"
            >
              <summary className="cursor-pointer font-medium text-white">
                {f.q}
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-10">
        <TrialCta />
      </div>
    </div>
  );
}
