
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  BrainCircuit,
  CircleDot,
  Cpu,
  LayoutDashboard,
  Newspaper,
  Radar,
  Search,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  Wallet,
  Zap,
  Bell,
  ArrowUpRight,
  Clock3,
} from "lucide-react";

type MarketAsset = {
  price: number | null;
  change24h: number | null;
  volume24h: number | null;
};

type MarketResponse = {
  AKT: MarketAsset;
  RENDER: MarketAsset;
  updatedAt: string;
};

const signals = [
  {
    title: "AI Infrastructure momentum detected",
    detail: "AKT · Market activity",
    time: "Demo signal",
    level: "HIGH",
    color: "#38d9ff",
  },
  {
    title: "Volume expansion above baseline",
    detail: "RENDER · Volume anomaly",
    time: "Demo signal",
    level: "MEDIUM",
    color: "#a78bfa",
  },
  {
    title: "Narrative strength increasing",
    detail: "AI & DePIN sector",
    time: "Demo signal",
    level: "INFO",
    color: "#34d399",
  },
];

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [market, setMarket] = useState<MarketResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchMarket = async () => {
      try {
        const response = await fetch("/api/market", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const data: MarketResponse = await response.json();

        if (isMounted) {
          setMarket(data);
          setApiError(null);
          setLoading(false);
        }
      } catch (error) {
        if (isMounted) {
          setApiError(
            error instanceof Error ? error.message : "Unknown API error"
          );
          setLoading(false);
        }
      }
    };

    fetchMarket();

    const interval = setInterval(fetchMarket, 5 * 60_000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const assets = [
    {
      symbol: "AKT",
      name: "Akash Network",
      data: market?.AKT,
      score: 82,
      color: "#38d9ff",
    },
    {
      symbol: "RENDER",
      name: "Render Network",
      data: market?.RENDER,
      score: 74,
      color: "#a78bfa",
    },
  ];

  const formatPrice = (price: number | null | undefined) =>
    price == null
      ? "—"
      : `$${price.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 6,
        })}`;

  const formatChange = (change: number | null | undefined) =>
    change == null
      ? "—"
      : `${change > 0 ? "+" : ""}${change.toFixed(2)}%`;

  const formatVolume = (volume: number | null | undefined) =>
    volume == null
      ? "—"
      : `$${(volume / 1_000_000).toFixed(2)}M`;

  return (
    <main className="min-h-screen bg-[#070b14] text-white flex overflow-hidden">
      {/* SIDEBAR */}
      <aside className="hidden lg:flex w-64 border-r border-white/10 bg-[#0a1020] p-6 flex-col">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center">
            <Radar className="text-cyan-400" size={22} />
          </div>
          <div>
            <div className="font-bold tracking-wide">CRYPTO RADAR</div>
            <div className="text-[10px] text-slate-500 tracking-[3px]">
              INTELLIGENCE SYSTEM
            </div>
          </div>
        </div>

        <div className="text-[10px] text-slate-500 tracking-[2px] mb-4">
          WORKSPACE
        </div>

        {[
          { name: "Overview", icon: LayoutDashboard },
          { name: "Market Radar", icon: Radar },
          { name: "Assets", icon: Wallet },
          { name: "AI Intelligence", icon: BrainCircuit },
          { name: "News & Narratives", icon: Newspaper },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              onClick={() => setActive(item.name)}
              className={`flex items-center gap-3 p-3 rounded-xl mb-2 text-sm transition ${
                active === item.name
                  ? "bg-cyan-400/10 text-cyan-300 border border-cyan-400/20"
                  : "text-slate-400 hover:bg-white/5"
              }`}
            >
              <Icon size={18} />
              {item.name}
            </button>
          );
        })}

        <div className="mt-auto border border-white/10 rounded-xl p-4 bg-white/[0.02]">
          <div className="flex items-center gap-2 text-emerald-400 text-xs mb-2">
            <CircleDot size={9} />
            MARKET API
          </div>
          <div className="text-xs text-slate-400">
            CoinGecko connection
          </div>
          <div className="text-[10px] text-slate-600 mt-1">
            Refresh every 60 seconds
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <section className="flex-1 p-5 md:p-8 min-w-0">
        {/* HEADER */}
        <header className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <div className="text-xs text-slate-500 mb-2">
              CRYPTO / INTELLIGENCE / OVERVIEW
            </div>
            <h1 className="text-2xl md:text-3xl font-bold">
              Intelligence Command Center
            </h1>
            <p className="text-sm text-slate-400 mt-2">
              Early signals. Market movements. Emerging opportunities.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs">
              <CircleDot
                size={9}
                className={market ? "text-emerald-400" : "text-amber-400"}
              />
              {market
                ? "LIVE API"
                : loading
                  ? "CONNECTING"
                  : "API ERROR"}
            </div>

            <button className="p-3 rounded-xl border border-white/10 text-slate-400">
              <Bell size={18} />
            </button>
          </div>
        </header>

        {/* API STATUS */}
        <div className="flex flex-wrap items-center gap-3 text-xs mb-6">
          {loading && (
            <span className="text-amber-300">
              Loading market data...
            </span>
          )}

          {apiError && (
            <span className="text-rose-400">
              API error: {apiError}
            </span>
          )}

          {market && (
            <span className="text-emerald-400">
              <CircleDot size={9} className="inline mr-2" />
              Connected · Updated:{" "}
              {new Date(market.updatedAt).toLocaleTimeString("el-GR")}
            </span>
          )}

          <span className="text-slate-500">
            Auto-refresh: 60 seconds
          </span>
        </div>

        {/* GLOBAL INTELLIGENCE */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="xl:col-span-2 rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 via-[#101a2d] to-[#0b1020] p-6"
          >
            <div className="flex justify-between items-start">
              <div>
                <div className="text-xs tracking-[2px] text-cyan-300">
                  GLOBAL INTELLIGENCE
                </div>
                <div className="text-slate-400 text-sm mt-2">
                  Intelligence score · Demo calculation
                </div>
              </div>
              <BrainCircuit className="text-cyan-300" size={26} />
            </div>

            <div className="flex items-end gap-3 mt-8">
              <div className="text-6xl font-bold">76</div>
              <div className="text-slate-400 text-sm mb-2">/ 100</div>
              <div className="text-cyan-300 text-xs mb-3">
                DEMO SCORE
              </div>
            </div>

            <div className="h-2 bg-white/10 rounded-full mt-5 overflow-hidden">
              <div className="h-full w-[76%] bg-cyan-400 rounded-full" />
            </div>

            <div className="grid grid-cols-3 gap-4 mt-7">
              <div>
                <div className="text-xl font-semibold">02</div>
                <div className="text-xs text-slate-500">Tracked assets</div>
              </div>
              <div>
                <div className="text-xl font-semibold">03</div>
                <div className="text-xs text-slate-500">Demo signals</div>
              </div>
              <div>
                <div className="text-xl font-semibold">LIVE</div>
                <div className="text-xs text-slate-500">Price feed</div>
              </div>
            </div>
          </motion.div>

          <div className="rounded-2xl border border-white/10 bg-[#0d1424] p-6">
            <div className="flex justify-between items-center">
              <div className="text-sm font-semibold">System Activity</div>
              <Activity className="text-emerald-400" size={20} />
            </div>

            <div className="space-y-6 mt-8">
              {[
                { label: "Market Data", value: market ? 100 : 0 },
                { label: "Volume Tracking", value: market ? 100 : 0 },
                { label: "AI Analysis", value: 0 },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-slate-400">{item.label}</span>
                    <span className="text-slate-300">{item.value}%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-cyan-400 rounded-full transition-all"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-xs text-slate-500">
              AI analysis is not connected yet.
            </div>
          </div>
        </div>

        {/* ASSET INTELLIGENCE */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold">Asset Intelligence</h2>
            <p className="text-xs text-slate-500 mt-1">
              Live market data from CoinGecko
            </p>
          </div>
          <div className="text-xs text-cyan-300 flex items-center gap-2">
            <TrendingUp size={15} />
            MARKET WATCH
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-7">
          {assets.map((asset) => (
            <motion.div
              key={asset.symbol}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-white/10 bg-[#0d1424] p-6 hover:border-white/20 transition"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center font-bold"
                    style={{
                      backgroundColor: `${asset.color}15`,
                      color: asset.color,
                    }}
                  >
                    {asset.symbol.slice(0, 1)}
                  </div>
                  <div>
                    <div className="font-semibold">{asset.symbol}</div>
                    <div className="text-xs text-slate-500">{asset.name}</div>
                  </div>
                </div>

                <div className="text-xs text-slate-500">
                  MARKET DATA
                </div>
              </div>

              <div className="flex justify-between items-end mt-7">
                <div className="text-3xl font-semibold">
                  {formatPrice(asset.data?.price)}
                </div>

                <div
                  className={`text-sm font-medium ${
                    (asset.data?.change24h ?? 0) >= 0
                      ? "text-emerald-400"
                      : "text-rose-400"
                  }`}
                >
                  {formatChange(asset.data?.change24h)}
                </div>
              </div>

              <div className="flex justify-between items-center mt-5 pt-4 border-t border-white/10">
                <div>
                  <div className="text-xs text-slate-500">24H VOLUME</div>
                  <div className="text-sm mt-1">
                    {formatVolume(asset.data?.volume24h)}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-slate-500">24H CHANGE</div>
                  <div className="text-sm mt-1">
                    {formatChange(asset.data?.change24h)}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* INTELLIGENCE FEED */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          <div className="xl:col-span-2 rounded-2xl border border-white/10 bg-[#0d1424] p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="font-semibold">Intelligence Feed</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Placeholder signals · Not generated from live analysis
                </p>
              </div>
              <Zap className="text-cyan-300" size={20} />
            </div>

            <div className="space-y-5">
              {signals.map((signal, index) => (
                <div
                  key={index}
                  className="flex gap-4 items-start border-b border-white/5 pb-4 last:border-0"
                >
                  <div
                    className="w-2 h-2 rounded-full mt-2"
                    style={{ backgroundColor: signal.color }}
                  />

                  <div className="flex-1">
                    <div className="text-sm font-medium">
                      {signal.title}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {signal.detail}
                    </div>
                    <div className="text-[10px] text-slate-600 mt-2">
                      {signal.time}
                    </div>
                  </div>

                  <div
                    className="text-[10px] tracking-wider px-2 py-1 rounded-md"
                    style={{
                      color: signal.color,
                      backgroundColor: `${signal.color}15`,
                    }}
                  >
                    {signal.level}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RISK MONITOR */}
          <div className="rounded-2xl border border-white/10 bg-[#0d1424] p-6">
            <div className="flex justify-between items-center">
              <h2 className="font-semibold">Risk Monitor</h2>
              <ShieldAlert className="text-amber-400" size={20} />
            </div>

            <div className="mt-8 text-center">
              <div className="text-4xl font-bold text-amber-400">
                MODERATE
              </div>
              <div className="text-xs text-slate-500 mt-2">
                Demo risk classification
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Market volatility</span>
                <span className="text-slate-300">Not calculated</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Liquidity risk</span>
                <span className="text-slate-300">Not calculated</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Unlock risk</span>
                <span className="text-slate-300">Not calculated</span>
              </div>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="mt-8 pt-5 border-t border-white/10 flex flex-wrap justify-between gap-3 text-[10px] text-slate-600 tracking-wider">
          <span>CRYPTO EARLY-WARNING SYSTEM</span>
          <span>LIVE PRICES · DEMO INTELLIGENCE</span>
        </footer>
      </section>
    </main>
  );
}
