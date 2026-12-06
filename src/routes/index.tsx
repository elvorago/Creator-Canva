import { createFileRoute } from "@tanstack/react-router";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { Marquee } from "@/components/portfolio/Marquee";
import { About } from "@/components/portfolio/About";
import { Work } from "@/components/portfolio/Work";
import { Services } from "@/components/portfolio/Services";
import { Metrics } from "@/components/portfolio/Metrics";
import { Testimonials } from "@/components/portfolio/Testimonials";
import { Brands } from "@/components/portfolio/Brands";
import { Process } from "@/components/portfolio/Process";
import { Pricing } from "@/components/portfolio/Pricing";
import { Faq } from "@/components/portfolio/Faq";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maya — Content Creator & Filmmaker Portfolio" },
      { name: "description", content: "Editorial content, brand films and creator strategy by Maya — based in Lisbon, working worldwide." },
      { property: "og:title", content: "Maya — Content Creator Portfolio" },
      { property: "og:description", content: "Stories worth watching. Lifestyle, fashion and travel content for considered brands." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=Inter:wght@300;400;500&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  useSmoothScroll();
  return (
    <main className="grain relative bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Work />
      <Services />
      <Metrics />
      <Testimonials />
      <Brands />
      <Process />
      <Pricing />
      <Faq />
      <Contact />
    </main>
  );
}
