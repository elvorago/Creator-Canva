import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import v1 from "@/assets/video-1.jpg";
import v2 from "@/assets/video-2.jpg";
import v3 from "@/assets/video-3.jpg";
import v4 from "@/assets/video-4.jpg";

gsap.registerPlugin(ScrollTrigger);

const works = [
  { img: v1, title: "Slow Mornings", client: "Aesop · Editorial", year: "2025", tag: "Short film" },
  { img: v2, title: "Walks in Lisbon", client: "Mango · Campaign", year: "2025", tag: "Reels series" },
  { img: v3, title: "Glow Ritual", client: "Rare Beauty", year: "2024", tag: "Product film" },
  { img: v4, title: "Quiet Interior", client: "&Tradition", year: "2024", tag: "Brand story" },
];

export function Work() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".work-card").forEach((card, i) => {
        gsap.from(card, {
          y: 80,
          opacity: 0,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: card, start: "top 85%" },
        });
        const img = card.querySelector(".work-img");
        if (img) {
          gsap.to(img, {
            yPercent: -12,
            ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
          });
        }
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="work" className="relative px-6 md:px-10 py-32 md:py-48 bg-secondary/30">
      <div className="flex items-end justify-between mb-16 md:mb-24">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-clay mb-4">(02) Selected Work</div>
          <h2 className="font-display text-5xl md:text-7xl">
            Recent <span className="italic text-clay">stories</span>
          </h2>
        </div>
        <div className="hidden md:block text-xs uppercase tracking-[0.25em] text-muted-foreground">04 / 24 projects</div>
      </div>

      <div className="grid grid-cols-12 gap-6 md:gap-10">
        {works.map((w, i) => (
          <a
            key={w.title}
            href="#"
            className={`work-card group block col-span-12 md:col-span-6 ${i % 2 === 1 ? "md:mt-32" : ""}`}
          >
            <div className="relative overflow-hidden rounded-md aspect-[4/5] bg-muted">
              <img
                src={w.img}
                alt={w.title}
                loading="lazy"
                className="work-img absolute inset-0 w-full h-[115%] object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute top-4 left-4 bg-background/90 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-[0.25em]">
                {w.tag}
              </div>
              <div className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-cream text-ink flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-2 group-hover:translate-x-0">
                ↗
              </div>
            </div>
            <div className="flex justify-between items-baseline mt-5">
              <div>
                <h3 className="font-display text-2xl md:text-3xl">{w.title}</h3>
                <div className="text-sm text-muted-foreground mt-1">{w.client}</div>
              </div>
              <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{w.year}</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
