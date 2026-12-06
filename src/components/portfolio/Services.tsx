import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  { n: "01", title: "Short-form Video", desc: "Reels, TikToks and vertical content built to perform — concept to final cut.", items: ["Concepting", "Shooting", "Editing", "Captions"] },
  { n: "02", title: "Brand Films", desc: "Cinematic 30–90s pieces for campaigns, launches and lookbooks.", items: ["Direction", "Production", "Color grade", "Sound"] },
  { n: "03", title: "Photo Direction", desc: "Editorial stills, flatlays and lifestyle imagery to round out a campaign.", items: ["Art direction", "Set styling", "Photography", "Retouch"] },
  { n: "04", title: "Creator Strategy", desc: "Helping brands work with creators that actually make sense for them.", items: ["Brief writing", "Casting", "Brand voice", "Workshops"] },
];

export function Services() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".svc-row").forEach((row) => {
        gsap.from(row, {
          y: 40, opacity: 0, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 88%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="services" className="px-6 md:px-10 py-32 md:py-48">
      <div className="text-xs uppercase tracking-[0.3em] text-clay mb-4">(03) Services</div>
      <h2 className="font-display text-5xl md:text-7xl mb-16 max-w-3xl">
        What we can <span className="italic text-clay">make</span> together.
      </h2>

      <div className="border-t border-border">
        {services.map((s) => (
          <div key={s.n} className="svc-row group grid grid-cols-12 gap-6 py-10 md:py-14 border-b border-border hover:bg-secondary/40 transition-colors duration-500 px-2 md:px-4 -mx-2 md:-mx-4 cursor-pointer">
            <div className="col-span-2 md:col-span-1 text-xs tracking-[0.25em] text-muted-foreground pt-2">{s.n}</div>
            <div className="col-span-10 md:col-span-4">
              <h3 className="font-display text-3xl md:text-5xl group-hover:text-clay transition-colors duration-500">{s.title}</h3>
            </div>
            <div className="col-span-12 md:col-span-4 text-base text-muted-foreground leading-relaxed">{s.desc}</div>
            <div className="col-span-12 md:col-span-3 flex flex-wrap gap-2 items-start pt-1">
              {s.items.map((i) => (
                <span key={i} className="text-[11px] uppercase tracking-[0.2em] border border-border rounded-full px-3 py-1">{i}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
