"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const PEACH = "#F7A45C";
const EMAIL = "damallayathin030@gmail.com";
const WHATSAPP = `https://wa.me/917981466508?text=${encodeURIComponent("Hi Yathin, I just visited your portfolio and I'm interested in your work. Could we catch up sometime when you're free?")}`;

const links = [
  { label: "LINKEDIN", href: "https://linkedin.com/in/damallayathin" },
  { label: "INSTAGRAM", href: "https://www.instagram.com/designpreneurss/" },
  { label: "RESUME", href: "/Damalla_Yathin_Resume.pdf" },
];

// Live India time, updated every 30 seconds
const useIndiaTime = () => {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const tick = () => setTime(`${fmt.format(new Date())} IST`);
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
};

export const CTA = () => {
  const time = useIndiaTime();

  return (
    <section id="contact" className="relative z-10 overflow-hidden font-[family-name:var(--font-jbmono)]">
      {/* Soft multi-colour glow behind the content */}
      <div
        aria-hidden
        className="absolute left-1/2 top-[8%] -translate-x-1/2 w-[900px] max-w-[140vw] h-[1000px] blur-3xl opacity-100 pointer-events-none"
        style={{
          background: [
            "radial-gradient(35% 22% at 50% 30%, rgba(255, 140, 40, 1), transparent 70%)",
            "radial-gradient(30% 25% at 38% 42%, rgba(235, 70, 40, 0.85), transparent 70%)",
            "radial-gradient(22% 22% at 22% 58%, rgba(40, 80, 190, 0.85), transparent 70%)",
            "radial-gradient(22% 22% at 78% 50%, rgba(40, 90, 200, 0.85), transparent 70%)",
            "radial-gradient(28% 20% at 62% 78%, rgba(230, 70, 40, 0.75), transparent 70%)",
            "radial-gradient(30% 20% at 40% 82%, rgba(255, 130, 40, 0.65), transparent 70%)",
          ].join(", "),
        }}
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 pt-20 sm:pt-28 pb-8 text-center">
        <h2 className="font-[family-name:var(--font-anton)] leading-[0.92] text-[17vw] sm:text-[8rem] lg:text-[9.5rem]">
          <span className="block bg-gradient-to-b from-white via-[#FFF8F0] to-[#F3DFCB] bg-clip-text text-transparent">
            LET&apos;S WORK
          </span>
          <span className="block bg-gradient-to-b from-white via-[#FFF8F0] to-[#F3DFCB] bg-clip-text text-transparent">
            TOGETHER
          </span>
        </h2>

        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-8 inline-flex items-center gap-3 pl-6 pr-1.5 py-1.5 rounded-full text-[#1a0f06] text-sm font-semibold hover:brightness-110 transition"
          style={{ background: PEACH }}
        >
          Chat with me directly
          <span className="w-9 h-9 rounded-full bg-[#1a0f06] flex items-center justify-center text-white">
            <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </a>

        {/* Local time · portrait · email */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-6 sm:gap-8">
          <div className="order-2 sm:order-1 sm:text-right text-[12px] tracking-[0.14em]">
            <div className="text-white/90">LOCAL TIME</div>
            <div className="text-white/55 mt-1">{time || " "}</div>
          </div>
          <div className="order-1 sm:order-2 mx-auto w-[220px] sm:w-[240px] aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 relative">
            <Image src="/contact-portrait.jpg" alt="Illustrated portrait of Damalla Yathin" fill sizes="240px" className="object-cover" />
          </div>
          <div className="order-3 sm:text-left text-[12px] tracking-[0.14em]">
            <div className="text-white/90">WRITE TO</div>
            <a href={`mailto:${EMAIL}`} className="block text-white/55 hover:text-white mt-1 tracking-normal transition-colors">
              {EMAIL}
            </a>
          </div>
        </div>

        <p className="mt-12 max-w-xl mx-auto text-base sm:text-lg text-white/85 leading-relaxed">
          Need short-form AI videos, a content pipeline, or a launch campaign? Tell me what you&apos;re working on and
          we&apos;ll take it from there.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[12px] tracking-[0.14em]">
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="hover:brightness-125" style={{ color: PEACH }}>
              {l.label} ↗
            </a>
          ))}
        </div>

        <footer className="mt-20 pt-5 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-2 text-[12px] text-white/50">
          <span>© 2026 Damalla Yathin</span>
          <span>I script it. AI builds it.</span>
        </footer>
      </div>
    </section>
  );
};
