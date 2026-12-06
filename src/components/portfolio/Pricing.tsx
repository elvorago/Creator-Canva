import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const tiers = [
  {
    name: "Spark",
    price: "€1.4k",
    unit: "/ project",
    desc: "A single short-form film for a launch, drop or moment.",
    features: ["1 concept · 1 shoot day", "1× 30s hero edit", "3× vertical cuts", "Color + sound", "5-day turnaround"],
    cta: "Best for drops",
  },
  {
    name: "Story",
    price: "€4.2k",
    unit: "/ project",
    desc: "A full mini-campaign: hero film plus a runway of social cuts.",
    features: ["Concept + moodboard", "2 shoot days", "1× 60s brand film", "8× short-form cuts", "Stills package (15)", "2 rounds of revisions"],
    featured: true,
    cta: "Most booked",
  },
  {
    name: "Studio",
    price: "From €9k",
    unit: "/ retainer",
    desc: "A monthly creative partner for brands shipping content non-stop.",
    features: ["Quarterly content strategy", "Monthly shoot day", "12+ deliverables / mo", "Direct WhatsApp line", "Performance reporting", "Priority calendar"],
    cta: "Long-term",
  },
];

export function Pricing() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".tier").forEach((el, i) => {
        gsap.from(el, {
          y: 60, opacity: 0, duration: 1, delay: i * 0.1, ease: "expo.out",
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="pricing" className="px-6 md:px-10 py-32 md:py-48">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-clay mb-4">(05) Investment</div>
          <h2 className="font-display text-5xl md:text-7xl max-w-2xl">
            Transparent <span className="italic text-clay">packages</span>.
          </h2>
        </div>
        <p className="text-sm text-muted-foreground max-w-sm">
          Every project is custom — these are starting points so you know what to expect before we hop on a call.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {tiers.map((t) => (
          <div
            key={t.name}
            className={`tier relative rounded-2xl p-7 md:p-9 flex flex-col border transition-all duration-500 ${
              t.featured
                ? "bg-ink text-cream border-ink shadow-[0_30px_60px_-30px_oklch(0.4_0.05_40_/_0.35)] md:scale-[1.03]"
                : "bg-background border-border hover:border-clay/40"
            }`}
          >
            {t.featured && (
              <span className="absolute -top-3 left-7 bg-clay text-cream text-[10px] uppercase tracking-[0.25em] px-3 py-1 rounded-full">
                ★ {t.cta}
              </span>
            )}
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-3xl">{t.name}</h3>
              {!t.featured && (
                <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{t.cta}</span>
              )}
            </div>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="font-display text-5xl">{t.price}</span>
              <span className={`text-sm ${t.featured ? "text-cream/60" : "text-muted-foreground"}`}>{t.unit}</span>
            </div>
            <p className={`mt-4 text-sm leading-relaxed ${t.featured ? "text-cream/70" : "text-muted-foreground"}`}>
              {t.desc}
            </p>
            <ul className={`mt-8 space-y-3 text-sm flex-1 ${t.featured ? "text-cream/90" : ""}`}>
              {t.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="text-clay mt-1">✦</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className={`mt-10 inline-flex items-center justify-between rounded-full pl-5 pr-2 py-2 text-xs uppercase tracking-[0.2em] transition-colors group ${
                t.featured
                  ? "bg-cream text-ink hover:bg-clay hover:text-cream"
                  : "bg-ink text-cream hover:bg-clay"
              }`}
            >
              Book {t.name}
              <span className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform group-hover:rotate-45 ${
                t.featured ? "bg-ink text-cream" : "bg-cream text-ink"
              }`}>↗</span>
            </a>
          </div>
        ))}
      </div>

      <p className="mt-12 text-center text-xs uppercase tracking-[0.25em] text-muted-foreground">
        VAT not included · 50% deposit to lock dates · Worldwide travel quoted separately
      </p>
    </section>
  );
}
