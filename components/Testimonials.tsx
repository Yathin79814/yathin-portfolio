import { Quote } from "lucide-react";
import { clientNames, testimonials } from "@/lib/testimonials";

export const Testimonials = () => {
  const approved = testimonials.filter((t) => t.approved && t.quote);

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-12">
        <div className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-3">CLIENTS</div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#FFFCF2] tracking-tight">
          {approved.length ? "What clients say" : "Brands I've worked with"}
        </h2>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 mb-14">
        {clientNames.map((name) => (
          <span key={name} className="text-xl sm:text-2xl font-extrabold tracking-tight text-white/45">
            {name}
          </span>
        ))}
      </div>

      {approved.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {approved.map((t) => (
            <figure
              key={t.client}
              className="flex flex-col justify-between bg-white/[0.04] border border-white/10 rounded-3xl p-7"
            >
              <div>
                <Quote size={22} className="text-[var(--color-accent)] mb-4" />
                <blockquote className="text-base text-[#FFFCF2]/90 leading-relaxed">“{t.quote}”</blockquote>
              </div>
              <figcaption className="mt-6 pt-5 border-t border-white/10">
                {t.name && <div className="text-sm font-bold text-[#FFFCF2]">{t.name}</div>}
                <div className="text-xs text-[var(--color-secondary)]">
                  {[t.role, t.client].filter(Boolean).join(", ")}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
};
