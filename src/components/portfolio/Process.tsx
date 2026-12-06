import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { n: "01", t: "Discovery", d: "We get on a call. I learn the brand, the audience, the why. You learn how I think." },
  { n: "02", t: "Concept", d: "I send a one-pager: mood, references, story beats. We tighten until it sings." },
  { n: "03", t: "Production", d: "Shoot days are calm and over-prepared. Small crew, big intent." },
  { n: "04", t: "Delivery", d: "Edit, grade, sound. You get masters plus platform-cut versions ready to ship." },
];

export function Process() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".proc-line", {
        scaleY: 0,
        transformOrigin: "top",
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 70%", scrub: true },
      });
      gsap.utils.toArray<HTMLElement>(".proc-step").forEach((el) => {
        gsap.from(el, {
          opacity: 0, x: -40, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 80%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="px-6 md:px-10 py-32 md:py-48">
      <div className="text-xs uppercase tracking-[0.3em] text-clay mb-4">(07) Process</div>
      <h2 className="font-display text-5xl md:text-7xl mb-20 max-w-3xl">
        From idea to <span className="italic text-clay">final frame</span>.
      </h2>

      <div className="relative max-w-4xl mx-auto pl-12 md:pl-20">
        <span className="proc-line absolute left-3 md:left-6 top-2 bottom-2 w-px bg-clay" />
        <div className="space-y-16 md:space-y-24">
          {steps.map((s) => (
            <div key={s.n} className="proc-step relative">
              <span className="absolute -left-12 md:-left-20 top-1 w-6 h-6 rounded-full border-2 border-clay bg-background flex items-center justify-center text-[10px]">●</span>
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">Step {s.n}</div>
              <h3 className="font-display text-4xl md:text-6xl mb-4">{s.t}</h3>
              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
