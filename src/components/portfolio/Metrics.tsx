import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { v: 248, suf: "M+", label: "Total views" },
  { v: 1.2, suf: "M", label: "Followers", float: true },
  { v: 86, suf: "%", label: "Avg. completion" },
  { v: 60, suf: "+", label: "Brands shipped" },
];

export function Metrics() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
        const target = parseFloat(el.dataset.v || "0");
        const float = el.dataset.float === "1";
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => {
            el.textContent = float ? obj.v.toFixed(1) : Math.round(obj.v).toString();
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative bg-ink text-cream px-6 md:px-10 py-32 md:py-44 overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-clay/30 blur-3xl" />
      <div className="relative">
        <div className="text-xs uppercase tracking-[0.3em] text-clay mb-4">(04) Results</div>
        <h2 className="font-display text-5xl md:text-7xl mb-20 max-w-3xl">
          Numbers we're <span className="italic">quietly</span> proud of.
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8">
          {stats.map((s) => (
            <div key={s.label} className="border-t border-cream/20 pt-6">
              <div className="font-display text-6xl md:text-8xl tracking-tight flex items-baseline">
                <span className="stat-num" data-v={s.v} data-float={s.float ? "1" : "0"}>0</span>
                <span className="text-clay">{s.suf}</span>
              </div>
              <div className="mt-4 text-xs uppercase tracking-[0.25em] text-cream/60">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
