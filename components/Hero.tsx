"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const PEACH = "#F7A45C";
const NAME = "YATHIN";
const GREETINGS = ["Hello", "Namaste", "Hola", "Bonjour"];

// Types a greeting, holds it, deletes it, then moves on to the next one
const useTypedGreeting = () => {
  const [text, setText] = useState(GREETINGS[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let word = 0;
    let len = GREETINGS[0].length;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      const current = GREETINGS[word];
      if (!deleting && len === current.length) {
        deleting = true;
        timer = setTimeout(step, 2200);
        return;
      }
      if (deleting && len === 0) {
        deleting = false;
        word = (word + 1) % GREETINGS.length;
        timer = setTimeout(step, 300);
        return;
      }
      len += deleting ? -1 : 1;
      setText(GREETINGS[word].slice(0, len));
      timer = setTimeout(step, deleting ? 60 : 110);
    };

    timer = setTimeout(step, 2200);
    return () => clearTimeout(timer);
  }, []);

  return text;
};

export const Hero = () => {
  const greeting = useTypedGreeting();

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative z-10 overflow-hidden font-[family-name:var(--font-jbmono)]"
      style={{
        backgroundImage: [
          "radial-gradient(60% 45% at 50% 0%, rgba(158, 98, 46, 0.8) 0%, rgba(110, 66, 30, 0.4) 45%, rgba(110, 66, 30, 0) 100%)",
          "radial-gradient(30% 40% at 8% 45%, rgba(120, 72, 34, 0.3) 0%, rgba(120, 72, 34, 0) 100%)",
          "radial-gradient(30% 40% at 92% 55%, rgba(120, 72, 34, 0.25) 0%, rgba(120, 72, 34, 0) 100%)",
        ].join(", "),
      }}
    >
      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 pt-28 sm:pt-36 pb-12 sm:pb-16 min-h-[151vw] sm:min-h-[120vw] lg:min-h-[61rem]">
        {/* Greeting with typing caret */}
        <p className="text-lg sm:text-2xl text-[#FFFCF2] mb-3 sm:mb-5">
          <span className="font-bold" style={{ color: PEACH }}>
            {greeting}
          </span>
          <span className="inline-block w-[2px] h-[1.1em] align-[-0.15em] ml-0.5 animate-pulse" style={{ background: PEACH }} />
          , I&apos;m
        </p>

        {/* Giant name, one letter per slot so it spans the full width */}
        <h1
          aria-label="Yathin"
          className="relative z-10 flex justify-between font-[family-name:var(--font-anton)] leading-[0.8] text-[27vw] lg:text-[23rem] select-none"
        >
          {NAME.split("").map((letter, i) => (
            <span
              key={i}
              aria-hidden
              className="bg-gradient-to-b from-white via-[#FFF8F0] to-[#F3DFCB] bg-clip-text text-transparent"
            >
              {letter}
            </span>
          ))}
        </h1>

        {/* Portrait in front of the name, fading out at the bottom */}
        <div
          className="absolute z-20 left-1/2 -translate-x-1/2 top-[46vw] sm:top-[40vw] lg:top-[19rem] h-[105vw] sm:h-[80vw] lg:h-[42rem] aspect-[648/999] pointer-events-none"
          style={{
            maskImage: "linear-gradient(to bottom, black 88%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 88%, transparent 100%)",
          }}
        >
          <Image
            src="/yathin-hero.png"
            alt="Damalla Yathin"
            fill
            priority
            sizes="(max-width: 1024px) 70vw, 420px"
            className="object-cover object-top"
          />
        </div>

        {/* Bottom row: intro on the left, status card on the right */}
        <div className="relative z-30 mt-[96vw] sm:mt-[62vw] lg:mt-10 grid grid-cols-1 lg:grid-cols-[minmax(0,330px)_1fr_minmax(0,300px)] gap-8 items-end">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-[#FFFCF2] leading-snug mb-4">
              I make AI videos that move the business.
            </h2>
            <p className="text-[13px] sm:text-sm text-white/70 leading-relaxed mb-5">
              I script, voice and edit short-form AI video for healthcare and tech brands: 200+ videos in 4 months for
              Influx Health, plus HXO Hub and KloudX.
            </p>
            <button
              onClick={() => scrollTo("work")}
              className="text-sm hover:underline underline-offset-4 cursor-pointer"
              style={{ color: PEACH }}
            >
              See my work ↘
            </button>
          </div>

          <div className="hidden lg:block" />

          <div className="rounded-2xl border border-white/15 bg-[#2b1d12]/75 backdrop-blur-md p-4">
            <div className="text-[10px] tracking-[0.18em] text-white/50 mb-1.5">CURRENTLY · HYDERABAD</div>
            <div className="text-[13px] font-semibold text-[#FFFCF2] pb-3 border-b border-white/10">
              AI Content Engineer at Influx Health
            </div>
            <div className="grid grid-cols-3 divide-x divide-white/10 border-b border-white/10">
              {[
                { value: "200+", label: "AI videos in 4 months" },
                { value: "30K+", label: "followers built" },
                { value: "5–10", label: "videos a day" },
              ].map((s) => (
                <div key={s.label} className="py-3 px-3 first:pl-0">
                  <div className="text-2xl font-semibold" style={{ color: PEACH }}>
                    {s.value}
                  </div>
                  <div className="text-[10px] leading-tight text-white/55 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between pt-3">
              <span className="flex items-center gap-2 text-[11px] text-[#FFFCF2]">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(52,211,153,0.2)]" />
                Open to freelance &amp; full-time
              </span>
              <button
                onClick={() => scrollTo("contact")}
                aria-label="Get in touch"
                className="w-7 h-7 rounded-full flex items-center justify-center text-[#1a0f06] cursor-pointer"
                style={{ background: PEACH }}
              >
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
