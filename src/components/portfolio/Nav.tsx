import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About", n: "01" },
  { href: "#work", label: "Work", n: "02" },
  { href: "#services", label: "Services", n: "03" },
  { href: "#pricing", label: "Pricing", n: "04" },
  { href: "#faq", label: "FAQ", n: "05" },
  { href: "#contact", label: "Contact", n: "06" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/80 backdrop-blur-md border-b border-border/60 py-3"
            : "py-5 border-b border-transparent"
        }`}
      >
        <div className="px-6 md:px-10 flex items-center justify-between">
          <a href="#top" className="font-display text-xl tracking-tight text-foreground flex items-center gap-2">
            Maya<span className="text-clay">.</span>
            <span className="hidden sm:inline-flex items-center gap-2 ml-3 pl-3 border-l border-border text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75" />
                <span className="relative rounded-full h-1.5 w-1.5 bg-emerald-500" />
              </span>
              Booking Q3
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.2em] text-foreground">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="relative group py-2">
                {l.label}
                <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-clay group-hover:w-full transition-all duration-500" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] bg-ink text-cream rounded-full pl-5 pr-2 py-2 hover:bg-clay transition-colors group"
            >
              Start a project
              <span className="w-7 h-7 rounded-full bg-cream text-ink flex items-center justify-center text-sm transition-transform group-hover:rotate-45">
                ↗
              </span>
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden relative w-11 h-11 rounded-full border border-border flex items-center justify-center bg-background"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <span className="flex flex-col gap-1.5">
                <span className={`block w-5 h-px bg-foreground transition-transform duration-300 ${open ? "translate-y-[3px] rotate-45" : ""}`} />
                <span className={`block w-5 h-px bg-foreground transition-transform duration-300 ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-500 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} />
        <div
          className={`absolute top-0 right-0 h-full w-[88%] max-w-sm bg-background shadow-2xl flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="px-6 pt-24 pb-8 flex-1 overflow-auto">
            <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-6">Menu</div>
            <ul className="flex flex-col">
              {links.map((l, i) => (
                <li key={l.href} className="border-b border-border">
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-5 group"
                  >
                    <span className="font-display text-4xl group-hover:text-clay transition-colors">{l.label}</span>
                    <span className="text-[10px] tracking-[0.25em] text-muted-foreground">{l.n}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-10 space-y-4">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between bg-ink text-cream rounded-full pl-6 pr-2 py-2"
              >
                <span className="text-xs uppercase tracking-[0.2em]">Start a project</span>
                <span className="w-9 h-9 rounded-full bg-cream text-ink flex items-center justify-center">↗</span>
              </a>
              <a href="mailto:hello@maya.studio" className="block text-sm text-muted-foreground">hello@maya.studio</a>
              <div className="flex gap-4 text-xs uppercase tracking-[0.25em] text-muted-foreground pt-4">
                <a href="#" className="hover:text-clay">IG</a>
                <a href="#" className="hover:text-clay">TT</a>
                <a href="#" className="hover:text-clay">YT</a>
                <a href="#" className="hover:text-clay">VM</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
