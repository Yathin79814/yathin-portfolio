"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

// Small "↑ TOP" pill, shown once the visitor has scrolled past the first screen
export const TopButton = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={`fixed right-5 bottom-24 md:bottom-6 z-[90] flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-[#0c0805]/80 backdrop-blur-md text-[11px] tracking-[0.15em] text-white/60 hover:text-white font-[family-name:var(--font-jbmono)] transition-opacity duration-300 cursor-pointer ${
        show ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <ArrowUp size={12} /> TOP
    </button>
  );
};
