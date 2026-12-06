import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const quotes = [
  { q: "Maya doesn't just make content — she gets the brand, then quietly outperforms every brief.", a: "Sofia Marques", r: "Brand Director, Aesop" },
  { q: "The most considered creator we've worked with. Every frame felt intentional.", a: "James Lin", r: "Marketing Lead, &Tradition" },
  { q: "She turned a 3-day shoot into a six-month content runway. Wild ROI.", a: "Priya Shah", r: "Founder, Lume Studio" },
];

export function Testimonials() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".quote").forEach((q) => {
        gsap.from(q, {
          opacity: 0, y: 60, duration: 1.2, ease: "expo.out",
          scrollTrigger: { trigger: q, start: "top 80%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="px-6 md:px-10 py-32 md:py-48">
      <div className="text-xs uppercase tracking-[0.3em] text-clay mb-4">(05) Words</div>
      <h2 className="font-display text-5xl md:text-7xl mb-20 max-w-3xl">
        Kind <span className="italic text-clay">words</span>.
      </h2>

      <div className="space-y-20 md:space-y-32 max-w-5xl mx-auto">
        {quotes.map((t, i) => (
          <figure key={i} className={`quote ${i % 2 === 1 ? "md:ml-auto md:text-right" : ""} max-w-2xl`}>
            <blockquote className="font-display text-3xl md:text-5xl leading-tight">
              <span className="text-clay">"</span>{t.q}<span className="text-clay">"</span>
            </blockquote>
            <figcaption className="mt-8 flex flex-col text-sm">
              <span className="font-display text-lg">{t.a}</span>
              <span className="text-muted-foreground text-xs uppercase tracking-[0.25em] mt-1">{t.r}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
