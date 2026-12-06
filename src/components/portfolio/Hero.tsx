import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import portrait from "@/assets/hero-portrait.jpg";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-meta", { opacity: 0, y: 20, duration: 1, delay: 0.9, ease: "power3.out" });
      gsap.from(".hero-img", { scale: 1.2, opacity: 0, duration: 1.6, ease: "expo.out", delay: 0.2 });
      gsap.from(".hero-mark", { opacity: 0, duration: 1, delay: 1.3 });

      // parallax
      gsap.to(".hero-img", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="top" className="relative min-h-screen w-full overflow-hidden pt-28 pb-12 px-6 md:px-10">
      <div className="absolute top-1/2 -right-20 w-[420px] h-[420px] rounded-full bg-clay/10 blur-3xl pointer-events-none" />

      <div className="relative grid grid-cols-12 gap-6 md:gap-8 items-stretch min-h-[calc(100vh-7rem)]">
        {/* Left: title + intro */}
        <div className="col-span-12 md:col-span-6 lg:col-span-5 flex flex-col justify-start gap-10 md:justify-self-end md:pt-16 lg:pt-20">
          <div className="hero-meta max-w-md">
            <h2 className="font-display text-3xl md:text-5xl leading-none tracking-tight">
              I'm <span className="italic text-clay">Maya</span>
            </h2>
            <div className="mt-4 flex items-start gap-4">
              <span className="mt-2.5 block w-12 h-px bg-clay shrink-0" />
              <p className="text-base md:text-lg text-foreground/75 leading-relaxed max-w-sm">
                A content creator & filmmaker crafting visual stories for lifestyle, fashion and travel brands.
              </p>
            </div>
          </div>

          <h1 className="font-display text-[15vw] md:text-[7vw] lg:text-[6.2vw] leading-[0.88] tracking-[-0.02em]">
            <span className="block">Stories</span>
            <span className="block">worth <span className="italic text-clay font-light">watching</span>.</span>
          </h1>
        </div>

        {/* Right: image */}
        <div className="col-span-12 md:col-span-6 lg:col-span-7 relative h-[60vh] md:h-auto md:min-h-[600px]">
          <div className="hero-img absolute inset-0 overflow-hidden rounded-md">
            <img
              src={portrait}
              alt="Maya portrait"
              className="w-full h-full object-cover"
              width={1024}
              height={1280}
            />
          </div>
          <div className="hero-mark absolute -top-4 -left-4 md:-left-10 bg-background px-3 py-1 text-[10px] uppercase tracking-[0.3em] rotate-[-4deg]">
            ★ Available for Q3
          </div>
        </div>
      </div>
    </section>
  );
}
