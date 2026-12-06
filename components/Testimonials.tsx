/* eslint-disable @next/next/no-img-element */
import { Star } from "lucide-react";
import { clients, reviews } from "@/lib/testimonials";

// Server component: only approved reviews reach the live site. In `next dev`, unapproved
// drafts are also shown (marked "Draft") so the layout can be previewed locally.
export const Testimonials = () => {
  const preview = process.env.NODE_ENV === "development";
  const shown = reviews.filter((r) => r.quote && (r.approved || preview));
  // No heading over an empty grid: the section appears once the first review is approved
  if (!shown.length) return null;

  return (
    <section id="testimonials" className="py-14 md:py-16 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      <h2 className="text-3xl sm:text-5xl font-extrabold text-[#FFFCF2] tracking-tight mb-10">
        Reviews from brands I&apos;ve worked for
      </h2>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 [&>*]:mb-6 [&>*]:break-inside-avoid">
        {shown.map((r) => {
          const client = clients.find((c) => c.name === r.client);
          const subtitle = r.name ? [r.role, r.client].filter(Boolean).join(", ") : "";
          return (
            <figure key={r.client} className="p-6 rounded-2xl bg-white/[0.04] border border-white/10">
              <div className="flex items-center justify-between gap-3 mb-5">
                {client && (
                  <div
                    className={`h-11 px-3 rounded-lg flex items-center ${
                      client.tile === "light" ? "bg-white" : "bg-[#080f15] border border-white/10"
                    }`}
                  >
                    <img src={client.logo} alt={client.name} className="h-7 w-auto max-w-[150px] object-contain" />
                  </div>
                )}
                {!r.approved && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-[10px] font-bold uppercase tracking-wider">
                    Draft
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1 mb-3" aria-label={`${r.rating} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    size={18}
                    className={i <= r.rating ? "fill-[#FBBC05] text-[#FBBC05]" : "fill-white/10 text-white/10"}
                  />
                ))}
              </div>

              <blockquote className="text-[15px] text-[#FFFCF2]/85 leading-relaxed">{r.quote}</blockquote>

              {(r.name || r.date) && (
                <figcaption className="mt-5 pt-4 border-t border-white/10">
                  {r.name && <div className="text-sm font-bold text-[#FFFCF2]">{r.name}</div>}
                  <div className="text-xs text-white/50">{[subtitle, r.date].filter(Boolean).join(" · ")}</div>
                </figcaption>
              )}
            </figure>
          );
        })}
      </div>
    </section>
  );
};
