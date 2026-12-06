"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, Volume2, VolumeX, X } from "lucide-react";

type Client = "HXO Hub" | "Influx Health" | "KloudX";

interface LatestItem {
  id: string;
  client: Client;
  title: string;
  desc: string;
  format: "9:16" | "4:5";
  duration: string;
}

// Newest client work. Web copies (720p) live in public/videos/latest; originals stay in Downloads/new work.
const latestWork: LatestItem[] = [
  {
    id: "hxo-small-practice-gap",
    client: "HXO Hub",
    title: "The Small-Practice AI Gap",
    desc: "A data-led reel on why small practices trail large health systems on AI comfort (43% vs 65% in athenahealth's 2026 physician survey). It reframes the gap as missing support, not missing interest, and positions HXO Hub as the vetting partner.",
    format: "9:16",
    duration: "0:58",
  },
  {
    id: "influx-trust-gap",
    client: "Influx Health",
    title: "The Trust Gap",
    desc: "Opens on Ipsos 2026 data (58% of people trust doctors, 14% trust influencers) and makes the case for doctors on camera, with Influx handling topics, scripts, edits and NMC review.",
    format: "9:16",
    duration: "1:01",
  },
  {
    id: "kloudx-gpu-buyers",
    client: "KloudX",
    title: "Who's Actually Buying GPUs?",
    desc: "A sourced explainer on who buys GPUs outside the AI labs: pharma (Lilly, Roche), trading firms and banks, and why risk reviews stall deals. Big-number motion graphics, ending on KloudX's capacity assessment.",
    format: "9:16",
    duration: "1:11",
  },
  {
    id: "hxo-3-reasons",
    client: "HXO Hub",
    title: "3 Reasons It Could Fail",
    desc: "A pre-mortem for doctors buying AI: write down three ways a tool could fail in your practice, then make the vendor answer each one before you sign. Illustrated editorial style with kinetic type, cut for LinkedIn.",
    format: "4:5",
    duration: "1:15",
  },
  {
    id: "influx-sixteen-jobs",
    client: "Influx Health",
    title: "Marketing Is 16 Jobs",
    desc: "Breaks clinic marketing into the jobs it really involves, from strategy and design to the Google profile, ads and compliance checks, and pitches Influx Health as the one team that covers all of them.",
    format: "9:16",
    duration: "1:05",
  },
  {
    id: "kloudx-cloud-building",
    client: "KloudX",
    title: "AI Cloud in Your Building",
    desc: "What it takes to turn a building into an AI-ready site: power, cooling and network, a 3–6 month install timeline, and finding GPU-ready capacity. Motion-graphics overlays on 3D scenes.",
    format: "9:16",
    duration: "1:01",
  },
  {
    id: "hxo-verify-vendors",
    client: "HXO Hub",
    title: "Verify Your AI Vendors",
    desc: "Built on Clearwater's 2026 benchmark: only 14% of healthcare organizations verify their AI vendors' safeguards. Turns the stat into three questions to ask before signing.",
    format: "9:16",
    duration: "0:58",
  },
  {
    id: "influx-greeting-feed",
    client: "Influx Health",
    title: "The Greetings-Only Feed",
    desc: "Why a clinic feed full of festival greetings tells new patients nothing, and what every post should do instead: help people find you, explain, introduce the team and make booking obvious.",
    format: "9:16",
    duration: "0:55",
  },
  {
    id: "hxo-hallway-sentence",
    client: "HXO Hub",
    title: "The Hallway Sentence",
    desc: "For health-tech founders: your product gets explained in ten seconds between appointments, so it needs a one-breath sentence and a trusted introducer. Kinetic type with a live countdown and checklist graphics.",
    format: "4:5",
    duration: "1:00",
  },
];

const clients = ["All", "HXO Hub", "Influx Health", "KloudX"] as const;

const srcFor = (id: string) => `/videos/latest/${id}.mp4`;
const posterFor = (id: string) => `/videos/latest/posters/${id}.jpg`;

const LatestCard = ({ item, onOpen }: { item: LatestItem; onOpen: () => void }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [previewMuted, setPreviewMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  // The preview video only exists while hovered, so idle cards cost one small image each
  useEffect(() => {
    const el = videoRef.current;
    if (!isHovered || !el) return;
    el.muted = true;
    setPreviewMuted(true);
    el.play().catch(() => {});
  }, [isHovered]);

  const togglePreviewMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setPreviewMuted(el.muted);
  };

  return (
    <article className="group flex flex-col">
      <div
        role="button"
        tabIndex={0}
        aria-label={`Play ${item.title}`}
        onClick={onOpen}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onOpen()}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative aspect-[9/16] w-full rounded-3xl overflow-hidden bg-[#0d0d10] border border-white/10 hover:border-[var(--color-accent)]/60 transition-colors duration-300 cursor-pointer"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={posterFor(item.id)}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 w-full h-full ${item.format === "4:5" ? "object-contain" : "object-cover"}`}
        />

        {isHovered && (
          <video
            ref={videoRef}
            src={srcFor(item.id)}
            loop
            muted
            playsInline
            className={`absolute inset-0 w-full h-full ${item.format === "4:5" ? "object-contain" : "object-cover"}`}
          />
        )}

        <div className="absolute top-3.5 left-3.5 bg-black/80 px-3 py-1 rounded-full text-[10px] font-bold text-[var(--color-accent)] uppercase tracking-wider border border-white/15">
          {item.client}
        </div>
        <div className="absolute top-3.5 right-3.5 bg-black/80 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold text-white/90 border border-white/15">
          {item.format} · {item.duration}
        </div>

        {isHovered ? (
          <button
            onClick={togglePreviewMute}
            aria-label={previewMuted ? "Unmute preview" : "Mute preview"}
            className="absolute bottom-4 right-4 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/80 border border-white/20 text-[11px] font-bold text-white hover:bg-[var(--color-accent)] transition-colors cursor-pointer"
          >
            {previewMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            <span>{previewMuted ? "Unmute" : "Mute"}</span>
          </button>
        ) : (
          <div className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-white">
            <Play size={18} className="fill-current ml-0.5" />
          </div>
        )}
      </div>

      <div className="pt-5 px-1">
        <h3 className="text-lg font-extrabold text-[#FFFCF2] leading-snug mb-2 group-hover:text-[var(--color-accent)] transition-colors">
          {item.title}
        </h3>
        <p className="text-sm text-[var(--color-secondary)]/90 leading-relaxed">{item.desc}</p>
      </div>
    </article>
  );
};

export const LatestWork = () => {
  const [activeClient, setActiveClient] = useState<(typeof clients)[number]>("All");
  const [openItem, setOpenItem] = useState<LatestItem | null>(null);

  const visible = activeClient === "All" ? latestWork : latestWork.filter((i) => i.client === activeClient);

  useEffect(() => {
    if (!openItem) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenItem(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openItem]);

  return (
    <section id="work" className="py-14 md:py-16 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 border-b border-white/10 pb-8">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-2">
            LATEST CLIENT WORK
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#FFFCF2] tracking-tight">
            Scripted, voiced, cut and shipped.
          </h2>
        </div>
        <p className="text-sm sm:text-base text-white/60 max-w-lg leading-relaxed">
          Recent AI videos for HXO Hub, Influx Health and KloudX, each built from an evidence-backed script with AI voiceover, motion graphics and a clear call to action.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-12">
        {clients.map((c) => {
          const isActive = activeClient === c;
          const count = c === "All" ? latestWork.length : latestWork.filter((i) => i.client === c).length;
          return (
            <button
              key={c}
              onClick={() => setActiveClient(c)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#FFFCF2] text-[#121212]"
                  : "bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              <span>{c}</span>
              <span className={`text-[10px] font-mono ${isActive ? "text-[#121212]/60" : "text-white/40"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
        {visible.map((item) => (
          <LatestCard key={item.id} item={item} onOpen={() => setOpenItem(item)} />
        ))}
      </div>

      <AnimatePresence>
        {openItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setOpenItem(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-[#141418] border border-white/15 rounded-3xl overflow-hidden flex flex-col max-h-[92vh]"
            >
              <div className="flex items-start justify-between gap-4 p-4 border-b border-white/10">
                <div>
                  <span className="text-[10px] text-[var(--color-accent)] font-bold uppercase tracking-widest">
                    {openItem.client}
                  </span>
                  <h3 className="text-sm font-bold text-[#FFFCF2] leading-snug">{openItem.title}</h3>
                </div>
                <button
                  onClick={() => setOpenItem(null)}
                  aria-label="Close"
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
              <div className={`relative w-full bg-black ${openItem.format === "4:5" ? "aspect-[4/5]" : "aspect-[9/16]"} max-h-[70vh]`}>
                <video src={srcFor(openItem.id)} controls autoPlay playsInline className="w-full h-full object-contain" />
              </div>
              <p className="p-4 text-xs text-[var(--color-secondary)] leading-relaxed overflow-y-auto">{openItem.desc}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
