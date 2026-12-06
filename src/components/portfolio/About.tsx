import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import bts from "@/assets/about-bts.jpg";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-word", {
        opacity: 0.15,
        stagger: 0.04,
        scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: 1 },
      });
      gsap.to(".about-img", {
        yPercent: -15,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const text = "I tell stories with light, motion and quiet detail. Six years of working with independent labels and global names taught me that great content isn't loud — it's specific.";

  return (
    <section ref={root} id="about" className="relative px-6 md:px-10 py-32 md:py-48">
      <div className="grid grid-cols-12 gap-6 md:gap-10">
        <div className="col-span-12 md:col-span-4 md:sticky md:top-24 self-start">
          <div className="overflow-hidden rounded-md aspect-[4/5]">
            <img src={bts} alt="Behind the scenes" loading="lazy" className="about-img w-full h-[120%] object-cover" />
          </div>
          <div className="mt-4 text-xs uppercase tracking-[0.25em] text-muted-foreground flex justify-between">
            <span>Studio</span>
            <span>Lisbon · Remote</span>
          </div>
        </div>

        <div className="col-span-12 md:col-span-8 md:pl-10">
          <div className="text-xs uppercase tracking-[0.3em] text-clay mb-8">(01) About</div>
          <p className="font-display text-3xl md:text-5xl leading-[1.15]">
            {text.split(" ").map((w, i) => (
              <span key={i} className="about-word inline-block mr-[0.25em]">{w}</span>
            ))}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-16 text-sm">
            {[
              { label: "Based in", v: "Lisbon, PT" },
              { label: "Speaks", v: "EN · PT · FR" },
              { label: "Tools", v: "Sony FX3 · DJI" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">{s.label}</div>
                <div className="font-display text-xl">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
