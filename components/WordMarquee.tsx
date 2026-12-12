// Big condensed words drifting left, separated by peach four-point stars.
// Pure CSS animation (no JS per frame); stops for reduced-motion users.
const WORDS = ["SCRIPT IT", "VOICE IT", "CUT IT", "SHIP IT"];

const Star = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-9 sm:h-9 shrink-0" aria-hidden>
    <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="#F7A45C" />
  </svg>
);

const Row = () => (
  <div className="flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12 shrink-0">
    {[...WORDS, ...WORDS].map((w, i) => (
      <div key={i} className="flex items-center gap-8 sm:gap-12">
        <span className="font-[family-name:var(--font-anton)] text-5xl sm:text-7xl text-[#FFFCF2] whitespace-nowrap leading-none">
          {w}
        </span>
        <Star />
      </div>
    ))}
  </div>
);

export const WordMarquee = () => (
  <div className="relative z-10 border-y border-white/10 py-7 sm:py-9 overflow-hidden" aria-label={WORDS.join(", ")}>
    <div className="word-marquee flex w-max" aria-hidden>
      <Row />
      <Row />
    </div>
  </div>
);
