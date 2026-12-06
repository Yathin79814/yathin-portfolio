"use client";

/* eslint-disable @next/next/no-img-element */
import { motion } from "framer-motion";

// Official logos as published by each brand (Wikimedia Commons, simple-icons or the brand's
// own site icon), shown as-is with no filters or glow. Files live in public/logos/tools.
// shape: how the brand itself displays its app icon (square icons get iOS-style corners).
const tools = [
  { name: "Higgsfield AI", src: "/logos/tools/higgsfield.png", shape: "rounded-[22%]" },
  { name: "ElevenLabs", src: "/logos/tools/elevenlabs.svg" },
  { name: "Claude", src: "/logos/tools/claude.svg" },
  { name: "HeyGen", src: "/logos/tools/heygen.svg" },
  { name: "CapCut", src: "/logos/tools/capcut.svg" },
  { name: "ChatGPT", src: "/logos/tools/chatgpt.svg" },
  { name: "Gemini", src: "/logos/tools/gemini.svg" },
  { name: "Figma", src: "/logos/tools/figma.svg" },
  { name: "Photoshop", src: "/logos/tools/photoshop.svg" },
  { name: "Lightroom", src: "/logos/tools/lightroom.svg" },
  { name: "Premiere Pro", src: "/logos/tools/premiere.svg" },
  { name: "Canva", src: "/logos/tools/canva.png", shape: "rounded-full" },
  { name: "Notion", src: "/logos/tools/notion.svg" },
  { name: "Instagram", src: "/logos/tools/instagram.svg" },
  { name: "Pinterest", src: "/logos/tools/pinterest.svg" },
  { name: "YouTube", src: "/logos/tools/youtube.svg" },
];

export const ToolMarquee = () => {
  return (
    <div className="py-6 w-full overflow-hidden relative border-y border-white/10">
      {/* Edge fades for smooth entry/exit */}
      <div className="absolute inset-y-0 left-0 w-16 md:w-48 bg-gradient-to-r from-[#121212] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 md:w-48 bg-gradient-to-l from-[#121212] to-transparent z-10 pointer-events-none" />

      <div className="flex w-max">
        <motion.div
          className="flex space-x-12 md:space-x-20 px-6 md:px-12 items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 36, repeat: Infinity }}
        >
          {/* Repeated so the loop is seamless */}
          {[...tools, ...tools, ...tools, ...tools].map((tool, idx) => (
            <div key={idx} className="group relative flex flex-col items-center justify-center px-4">
              <img
                src={tool.src}
                alt={tool.name}
                loading="lazy"
                decoding="async"
                draggable={false}
                className={`h-8 md:h-9 w-auto max-w-[44px] object-contain ${tool.shape ?? ""}`}
              />
              <span className="absolute -bottom-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[10px] md:text-xs font-semibold text-white whitespace-nowrap tracking-wider uppercase">
                {tool.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
