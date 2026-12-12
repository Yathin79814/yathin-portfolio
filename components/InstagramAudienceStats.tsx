"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Bookmark, Eye, Heart, MessageCircle, Play, Share2, TrendingUp } from "lucide-react";

const PEACH = "#F7A45C";
const ACCENT = "#EB5E28";

type Tab = "reach" | "formats" | "engagement";
const TABS: { id: Tab; label: string }[] = [
  { id: "reach", label: "Reach" },
  { id: "formats", label: "Formats" },
  { id: "engagement", label: "Engagement" },
];

const reachData = [
  { day: "Mon", reach: 9800, content: "Reel", label: "UI Principles" },
  { day: "Tue", reach: 10450, content: "Post", label: "Figma Shortcuts" },
  { day: "Wed", reach: 11200, content: "Reel", label: "Landing Page Hack" },
  { day: "Thu", reach: 10100, content: "Reel", label: "Aesthetic Layouts" },
  { day: "Fri", reach: 12840, content: "Reel + Post", label: "Portfolio Audit" },
  { day: "Sat", reach: 10600, content: "Post", label: "Color Systems" },
  { day: "Sun", reach: 11400, content: "Reel", label: "Grid Mechanics" },
];

const engagement = [
  { label: "Likes ratio", value: "4.1%", icon: Heart },
  { label: "Comments", value: "1.2%", icon: MessageCircle },
  { label: "Shares", value: "2.3%", icon: Share2 },
  { label: "Saves", value: "3.8%", icon: Bookmark },
];

// Chart geometry (SVG user units)
const W = 360;
const H = 150;
const PAD_X = 14;
const PAD_TOP = 26;
const PAD_BOTTOM = 26;
const MIN = 8500;
const MAX = 13500;

const points = reachData.map((d, i) => ({
  ...d,
  x: PAD_X + (i / (reachData.length - 1)) * (W - PAD_X * 2),
  y: PAD_TOP + (1 - (d.reach - MIN) / (MAX - MIN)) * (H - PAD_TOP - PAD_BOTTOM),
}));

// Smooth curve through the points (Catmull-Rom converted to cubic Béziers)
const smoothPath = points.reduce((acc, p, i, arr) => {
  if (i === 0) return `M ${p.x} ${p.y}`;
  const p0 = arr[i - 2] ?? arr[i - 1];
  const p1 = arr[i - 1];
  const p3 = arr[i + 1] ?? p;
  const c1x = p1.x + (p.x - p0.x) / 6;
  const c1y = p1.y + (p.y - p0.y) / 6;
  const c2x = p.x - (p3.x - p1.x) / 6;
  const c2y = p.y - (p3.y - p1.y) / 6;
  return `${acc} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p.x} ${p.y}`;
}, "");
const areaPath = `${smoothPath} L ${points[points.length - 1].x} ${H - PAD_BOTTOM} L ${points[0].x} ${H - PAD_BOTTOM} Z`;
const avg = Math.round(reachData.reduce((s, d) => s + d.reach, 0) / reachData.length);
const avgY = PAD_TOP + (1 - (avg - MIN) / (MAX - MIN)) * (H - PAD_TOP - PAD_BOTTOM);
const peakIndex = reachData.reduce((best, d, i) => (d.reach > reachData[best].reach ? i : best), 0);

// Counts up once on mount with an ease-out curve
const useCountUp = (from: number, to: number, ms: number) => {
  const [value, setValue] = useState(from);
  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      setValue(Math.round(from + (to - from) * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [from, to, ms]);
  return value;
};

export default function InstagramAudienceStats() {
  const [tab, setTab] = useState<Tab>("reach");
  const [hover, setHover] = useState<number | null>(null);
  const followers = useCountUp(31200, 31642, 1600);
  const active = hover ?? peakIndex;

  return (
    // Gradient hairline border: a 1px padded wrapper with the gradient behind the card
    <div className="w-full h-full rounded-[28px] p-px bg-gradient-to-br from-[#F7A45C]/60 via-white/10 to-white/[0.04]">
      <div className="relative h-full rounded-[27px] bg-[#110c08]/95 overflow-hidden p-6 sm:p-7 flex flex-col gap-6 select-none">
        {/* Soft top glow */}
        <div
          aria-hidden
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[120%] h-48 pointer-events-none"
          style={{ background: "radial-gradient(50% 50% at 50% 50%, rgba(247,164,92,0.18), transparent 70%)" }}
        />

        {/* Header */}
        <div className="relative flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full p-[2px] bg-[conic-gradient(from_200deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75)]">
              <div className="w-full h-full rounded-full bg-[#110c08] p-[2px]">
                <img src="/logos/designpreneurss.svg" alt="" className="w-full h-full rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-[15px] text-[#FFFCF2]">@designpreneurss</span>
                <BadgeCheck size={16} className="text-[#3897f0] fill-[#3897f0]/20" />
              </div>
              <span className="font-[family-name:var(--font-jbmono)] text-[11px] tracking-wide text-white/45">
                AI · Photoshop · UI &amp; UX
              </span>
            </div>
          </div>
          <a
            href="https://www.instagram.com/designpreneurss/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full border border-white/15 text-[11px] text-white/70 hover:text-white hover:border-white/30 transition-colors"
          >
            View profile <ArrowUpRight size={12} />
          </a>
        </div>

        {/* Headline numbers: one hero figure, two quiet supporting figures */}
        <div className="relative grid grid-cols-[1.4fr_1fr_1fr] items-end">
          <div>
            <div className="font-[family-name:var(--font-jbmono)] text-[10px] tracking-[0.18em] text-white/45 mb-2">FOLLOWERS</div>
            <div className="flex items-end gap-2">
              <span className="font-[family-name:var(--font-anton)] text-5xl sm:text-6xl leading-none text-[#FFFCF2] tabular-nums">
                {followers.toLocaleString()}
              </span>
              <span className="mb-1 flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-emerald-400/10 text-emerald-300 text-[11px] font-semibold">
                <TrendingUp size={11} /> 12.4%
              </span>
            </div>
          </div>
          <div className="pl-5 border-l border-white/10">
            <div className="font-[family-name:var(--font-jbmono)] text-[10px] tracking-[0.18em] text-white/45 mb-2">DAILY REACH</div>
            <div className="text-2xl font-bold leading-none" style={{ color: PEACH }}>
              10K+
            </div>
          </div>
          <div className="pl-5 border-l border-white/10">
            <div className="font-[family-name:var(--font-jbmono)] text-[10px] tracking-[0.18em] text-white/45 mb-2">POSTING</div>
            <div className="text-[13px] font-semibold text-[#FFFCF2] leading-tight">Reels &amp; posts</div>
            <div className="text-[11px] text-white/45">Daily</div>
          </div>
        </div>

        {/* Panel with segmented control */}
        <div className="relative flex-1 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 sm:p-5 flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-3">
            <span className="text-[13px] font-semibold text-white/85">
              {tab === "reach" ? "Organic reach · this week" : tab === "formats" ? "Reach share by format" : "Engagement rates"}
            </span>
            <div className="relative flex p-1 rounded-full bg-black/40 border border-white/10">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`relative px-3 py-1 text-[11px] font-semibold rounded-full transition-colors cursor-pointer ${
                    tab === t.id ? "text-[#1a0f06]" : "text-white/55 hover:text-white"
                  }`}
                >
                  {tab === t.id && (
                    <motion.span
                      layoutId="ig-tab"
                      className="absolute inset-0 rounded-full"
                      style={{ background: PEACH }}
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {tab === "reach" && (
              <motion.div
                key="reach"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative flex-1 min-h-[150px]"
              >
                <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full overflow-visible" onMouseLeave={() => setHover(null)}>
                  <defs>
                    <linearGradient id="ig-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={PEACH} stopOpacity="0.28" />
                      <stop offset="100%" stopColor={PEACH} stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="ig-line" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor={ACCENT} />
                      <stop offset="100%" stopColor={PEACH} />
                    </linearGradient>
                    <filter id="ig-glow" x="-10%" y="-40%" width="120%" height="180%">
                      <feGaussianBlur stdDeviation="3" result="b" />
                      <feMerge>
                        <feMergeNode in="b" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {[0, 0.5, 1].map((f) => (
                    <line
                      key={f}
                      x1={PAD_X}
                      x2={W - PAD_X}
                      y1={PAD_TOP + f * (H - PAD_TOP - PAD_BOTTOM)}
                      y2={PAD_TOP + f * (H - PAD_TOP - PAD_BOTTOM)}
                      stroke="rgba(255,255,255,0.06)"
                    />
                  ))}
                  <line x1={PAD_X} x2={W - PAD_X} y1={avgY} y2={avgY} stroke="rgba(255,255,255,0.22)" strokeDasharray="2 4" />
                  <text x={PAD_X} y={avgY - 5} textAnchor="start" fill="rgba(255,255,255,0.45)" fontSize="8.5" fontFamily="var(--font-jbmono)">
                    AVG {(avg / 1000).toFixed(1)}K
                  </text>

                  <path d={areaPath} fill="url(#ig-area)" />
                  <motion.path
                    d={smoothPath}
                    fill="none"
                    stroke="url(#ig-line)"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    filter="url(#ig-glow)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />

                  {/* Active guide line + point */}
                  <line x1={points[active].x} x2={points[active].x} y1={PAD_TOP - 6} y2={H - PAD_BOTTOM} stroke="rgba(247,164,92,0.35)" />
                  <circle cx={points[active].x} cy={points[active].y} r={5} fill="#110c08" stroke={PEACH} strokeWidth={2.5} />

                  {points.map((p, i) => (
                    <g key={p.day}>
                      {/* wide invisible hit area per day */}
                      <rect
                        x={p.x - (W - PAD_X * 2) / 12}
                        y={0}
                        width={(W - PAD_X * 2) / 6}
                        height={H}
                        fill="transparent"
                        onMouseEnter={() => setHover(i)}
                      />
                      <text
                        x={p.x}
                        y={H - 6}
                        textAnchor="middle"
                        fill={i === active ? "rgba(255,252,242,0.9)" : "rgba(255,255,255,0.4)"}
                        fontSize="9"
                        fontFamily="var(--font-jbmono)"
                      >
                        {p.day.toUpperCase()}
                      </text>
                    </g>
                  ))}
                </svg>

                {/* Floating label for the active day */}
                <div
                  className="absolute -top-1 pointer-events-none transition-[left] duration-200"
                  style={{ left: `${(points[active].x / W) * 100}%`, transform: "translateX(-50%)" }}
                >
                  <div className="whitespace-nowrap rounded-lg border border-white/15 bg-[#1b140e]/95 px-2.5 py-1 text-[10px] shadow-lg">
                    <span className="font-bold" style={{ color: PEACH }}>
                      {points[active].reach.toLocaleString()}
                    </span>
                    <span className="text-white/55"> · {points[active].content}</span>
                  </div>
                </div>
              </motion.div>
            )}

            {tab === "formats" && (
              <motion.div
                key="formats"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex-1 min-h-[150px] flex flex-col justify-center gap-5"
              >
                {[
                  { label: "Reels", share: 68, note: "~7.2K daily reach", icon: Play, from: ACCENT, to: PEACH },
                  { label: "Posts & guides", share: 32, note: "~3.4K daily reach", icon: Eye, from: "#4f7bd5", to: "#7fb3ff" },
                ].map((f) => {
                  const Icon = f.icon;
                  return (
                    <div key={f.label}>
                      <div className="flex items-baseline justify-between mb-2">
                        <span className="flex items-center gap-2 text-[13px] font-semibold text-[#FFFCF2]">
                          <Icon size={13} className="text-white/60" /> {f.label}
                        </span>
                        <span className="font-[family-name:var(--font-jbmono)] text-[11px] text-white/50">
                          <span className="text-[15px] font-bold text-[#FFFCF2]">{f.share}%</span> · {f.note}
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: `linear-gradient(90deg, ${f.from}, ${f.to})` }}
                          initial={{ width: 0 }}
                          animate={{ width: `${f.share}%` }}
                          transition={{ duration: 0.7, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  );
                })}
                <p className="text-[12px] text-white/50 leading-relaxed">
                  Reels reach new people through Explore; carousels and posts earn the saves.
                </p>
              </motion.div>
            )}

            {tab === "engagement" && (
              <motion.div
                key="engagement"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex-1 min-h-[150px] flex flex-col justify-center"
              >
                <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-white/10">
                  {engagement.map((e) => {
                    const Icon = e.icon;
                    return (
                      <div key={e.label} className="px-4 first:pl-0 py-2">
                        <Icon size={14} className="text-white/45 mb-3" />
                        <div className="text-2xl font-bold text-[#FFFCF2] leading-none">{e.value}</div>
                        <div className="font-[family-name:var(--font-jbmono)] text-[10px] tracking-wider text-white/45 mt-1.5 uppercase">
                          {e.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-5 flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3">
                  <span className="text-[12px] text-white/60">Total engagement rate</span>
                  <span className="text-[13px] font-bold" style={{ color: PEACH }}>
                    8.4% <span className="font-normal text-white/45">vs 2.1% industry</span>
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
