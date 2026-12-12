"use client";

import { motion } from "framer-motion";
import { Video, Sparkles, Zap, Users, MapPin, Briefcase, Layers, Shield, Megaphone, Camera, Globe } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface WorkItem {
  role: string;
  company: string;
  location: string;
  icon: LucideIcon;
  highlight: string;
  // Official company logo; the icon is used when none is available
  logo?: { src: string; tile: "light" | "none" };
}

interface CampusItem {
  role: string;
  company: string;
  icon: LucideIcon;
}

const work: WorkItem[] = [
  {
    role: "AI Content Engineer",
    company: "Influx Health",
    location: "Hyderabad",
    icon: Video,
    logo: { src: "/logos/clients/influx-health.png", tile: "light" },
    highlight:
      "200+ short-form AI videos in 4 months at 5–10 a day, on a Higgsfield, HeyGen, Claude and CapCut pipeline built for healthcare.",
  },
  {
    role: "Creative Design, AI Content & Marketing Intern",
    company: "Attacked AI",
    location: "Chennai",
    icon: Sparkles,
    highlight: "Shot and edited reels, made AI-assisted visuals daily, and ran content publishing, including podcast production.",
  },
  {
    role: "Digital Marketing Intern",
    company: "EVtron Tech",
    location: "Chennai",
    icon: Zap,
    logo: { src: "/logos/clients/evtron.png", tile: "none" },
    highlight: "Ran end-to-end social campaigns for an EV charging brand and helped win 2nd place at the IBCN Innovation Challenge.",
  },
  {
    role: "Founder & AI Content Engineer",
    company: "designpreneurss",
    location: "Remote",
    icon: Users,
    logo: { src: "/logos/designpreneurss.svg", tile: "none" },
    highlight: "Grew an Instagram brand to 30,000+ organic followers with reels, carousels and tutorials on UI/UX, Photoshop and Canva.",
  },
];

const campus: CampusItem[] = [
  { role: "Design Lead", company: "Samgatha / Vashisht Fest", icon: Layers },
  { role: "Student Coordinator", company: "Placement Cell", icon: Briefcase },
  { role: "Senior Under Officer", company: "NCC", icon: Shield },
  { role: "Organizing Committee", company: "CVIP 2024", icon: Globe },
  { role: "Publicity Lead", company: "SAVA Fest", icon: Megaphone },
  { role: "Core Member", company: "IMAGIX Photography", icon: Camera },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-14 md:py-16 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-2">CAREER JOURNEY</div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#FFFCF2] tracking-tight leading-tight">
            Where I&apos;ve shipped,{" "}
            <span className="italic bg-gradient-to-r from-[var(--color-accent)] via-[#f28e5a] to-[#FFFCF2] bg-clip-text text-transparent">
              at scale.
            </span>
          </h2>
        </div>
        <p className="text-sm text-white/60 max-w-sm">
          Healthcare AI pipelines, startup marketing and a creator brand I built from zero.
        </p>
      </div>

      {/* Work: four compact cards in one row on desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {work.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 hover:border-[var(--color-accent)]/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                {item.logo ? (
                  <div
                    className={`h-10 flex items-center ${item.logo.tile === "light" ? "bg-white rounded-lg px-2.5" : ""}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.logo.src} alt={item.company} className="h-7 w-auto max-w-[130px] object-contain" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-accent)]/15 border border-[var(--color-accent)]/30 flex items-center justify-center text-[var(--color-accent)]">
                    <Icon size={18} />
                  </div>
                )}
                <span className="flex items-center gap-1 text-[11px] text-white/45">
                  <MapPin size={11} /> {item.location}
                </span>
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)] mb-1">{item.company}</div>
              <h3 className="text-base font-extrabold text-[#FFFCF2] leading-snug mb-3">{item.role}</h3>
              <p className="text-[13px] text-[var(--color-secondary)] leading-relaxed">{item.highlight}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Campus & leadership: one compact row of tiles */}
      <div className="mt-8">
        <div className="text-xs font-bold uppercase tracking-widest text-white/50 mb-3">Campus &amp; leadership</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {campus.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.role} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3">
                <Icon size={16} className="text-[var(--color-accent)] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[13px] font-bold text-[#FFFCF2] leading-tight">{c.role}</div>
                  <div className="text-[11px] text-white/50 leading-tight mt-0.5">{c.company}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
