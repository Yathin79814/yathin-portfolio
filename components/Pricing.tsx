import { ArrowUpRight, Check } from "lucide-react";

const PEACH = "#F7A45C";
const WHATSAPP_NUMBER = "917981466508";

interface Plan {
  name: string;
  price: string;
  cadence: string;
  pitch: string;
  features: string[];
  cta: string;
  featured?: boolean;
}

const plans: Plan[] = [
  {
    name: "Pilot",
    price: "₹7,000",
    cadence: "one-time",
    pitch: "A low-risk first project to see how we work together.",
    features: ["4 AI short-form videos", "Scripting, AI generation and editing", "No monthly commitment"],
    cta: "Start a Pilot",
  },
  {
    name: "Starter",
    price: "₹20,000",
    cadence: "/ month",
    pitch: "A steady posting rhythm for one brand.",
    features: ["12 videos a month (3 a week)", "Scripting, captions and hooks", "Two rounds of revisions"],
    cta: "Choose Starter",
    featured: true,
  },
  {
    name: "Growth",
    price: "₹40,000",
    cadence: "/ month",
    pitch: "Full content engine with strategy and ads.",
    features: [
      "24 videos a month",
      "Content strategy",
      "Monthly hook and performance audit",
      "Ad-creative versions",
    ],
    cta: "Choose Growth",
  },
];

const whatsappFor = (plan: Plan) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Yathin, I just visited your portfolio and I'm interested in the ${plan.name} package (${plan.price} ${plan.cadence.replace("/ ", "per ")}). Could we catch up sometime when you're free?`
  )}`;

export const Pricing = () => (
  <section id="pricing" className="py-14 md:py-16 px-4 sm:px-6 md:px-12 max-w-6xl mx-auto relative z-10">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
      <div>
        <div className="text-xs font-bold uppercase tracking-widest text-[var(--color-accent)] mb-2">WORK WITH ME</div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#FFFCF2] tracking-tight">Simple packages.</h2>
      </div>
      <p className="text-sm text-white/60 max-w-sm">
        Start with a Pilot, then move to a monthly plan once you like the results. Need something else? Custom scopes are
        welcome.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
      {plans.map((plan) => (
        <div
          key={plan.name}
          className={`rounded-[26px] p-px ${
            plan.featured ? "bg-gradient-to-b from-[#F7A45C] via-[#F7A45C]/40 to-white/10" : "bg-white/10"
          }`}
        >
          <div className="relative h-full rounded-[25px] bg-[#110c08]/95 p-7 flex flex-col">
            {plan.featured && (
              <span
                className="absolute -top-3 left-7 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest text-[#1a0f06]"
                style={{ background: PEACH }}
              >
                RECOMMENDED
              </span>
            )}

            <div className="font-[family-name:var(--font-jbmono)] text-[11px] tracking-[0.2em] text-white/50 mb-4">
              {plan.name.toUpperCase()}
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="font-[family-name:var(--font-anton)] text-5xl text-[#FFFCF2] leading-none">{plan.price}</span>
              <span className="text-sm text-white/50">{plan.cadence}</span>
            </div>
            <p className="text-sm text-white/60 mb-6">{plan.pitch}</p>

            <ul className="space-y-3 mb-8">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-[#FFFCF2]/85">
                  <span
                    className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: "rgba(247,164,92,0.15)", color: PEACH }}
                  >
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href={whatsappFor(plan)}
              target="_blank"
              rel="noopener noreferrer"
              className={`group mt-auto flex items-center justify-between pl-5 pr-1.5 py-1.5 rounded-full text-sm font-semibold transition ${
                plan.featured
                  ? "text-[#1a0f06] hover:brightness-110"
                  : "border border-white/15 text-[#FFFCF2] hover:border-white/30"
              }`}
              style={plan.featured ? { background: PEACH } : undefined}
            >
              {plan.cta}
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center ${
                  plan.featured ? "bg-[#1a0f06] text-white" : "text-[#1a0f06]"
                }`}
                style={plan.featured ? undefined : { background: PEACH }}
              >
                <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </a>
          </div>
        </div>
      ))}
    </div>

    <p className="mt-6 text-center text-xs text-white/40">All prices in INR.</p>
  </section>
);
