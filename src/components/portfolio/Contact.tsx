import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projectTypes = ["Short-form video", "Brand film", "Photo direction", "Retainer", "Other"];
const budgets = ["< €2k", "€2–5k", "€5–10k", "€10k+"];

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const [type, setType] = useState(projectTypes[0]);
  const [budget, setBudget] = useState(budgets[1]);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-line span", {
        yPercent: 110,
        stagger: 0.1,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      gsap.from(".contact-form > *", {
        opacity: 0, y: 20, stagger: 0.06, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".contact-form", start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`New ${type} inquiry — ${data.get("name")}`);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nCompany: ${data.get("company")}\nEmail: ${data.get("email")}\nProject: ${type}\nBudget: ${budget}\nTimeline: ${data.get("timeline")}\n\n${data.get("message")}`
    );
    window.location.href = `mailto:hello@maya.studio?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section ref={root} id="contact" className="relative px-6 md:px-10 py-32 md:py-48 bg-ink text-cream overflow-hidden">
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-clay/40 blur-3xl pointer-events-none" />
      <div className="relative">
        <div className="text-xs uppercase tracking-[0.3em] text-clay mb-6">(07) Contact</div>
        <h2 className="font-display text-[14vw] md:text-[10vw] leading-[0.9]">
          <span className="reveal-line block contact-line"><span>Let's make</span></span>
          <span className="reveal-line block contact-line italic text-clay"><span>something</span></span>
          <span className="reveal-line block contact-line"><span>together.</span></span>
        </h2>

        <div className="mt-20 grid grid-cols-12 gap-8 md:gap-12">
          {/* Form */}
          <form onSubmit={onSubmit} className="contact-form col-span-12 md:col-span-7 space-y-8">
            <div className="grid sm:grid-cols-2 gap-6">
              <Field label="Name" name="name" required />
              <Field label="Company" name="company" />
            </div>
            <Field label="Email" name="email" type="email" required />

            <div>
              <Label>Project type</Label>
              <div className="flex flex-wrap gap-2">
                {projectTypes.map((p) => (
                  <Chip key={p} active={type === p} onClick={() => setType(p)}>{p}</Chip>
                ))}
              </div>
            </div>

            <div>
              <Label>Budget</Label>
              <div className="flex flex-wrap gap-2">
                {budgets.map((b) => (
                  <Chip key={b} active={budget === b} onClick={() => setBudget(b)}>{b}</Chip>
                ))}
              </div>
            </div>

            <Field label="Timeline" name="timeline" placeholder="e.g. shoot in August, deliver early Sept" />

            <div>
              <Label>Tell me about it</Label>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="The brand, the idea, what success looks like…"
                className="w-full bg-transparent border-b border-cream/30 py-3 text-cream placeholder:text-cream/40 focus:outline-none focus:border-clay transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="group inline-flex items-center justify-between bg-cream text-ink rounded-full pl-6 pr-2 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-clay hover:text-cream transition-colors"
            >
              {sent ? "Opening your email…" : "Send inquiry"}
              <span className="ml-4 w-9 h-9 rounded-full bg-ink text-cream flex items-center justify-center transition-transform group-hover:rotate-45">↗</span>
            </button>
            <p className="text-[11px] uppercase tracking-[0.25em] text-cream/40">
              Avg. reply within 24h · Mon–Fri
            </p>
          </form>

          {/* Sidebar info */}
          <aside className="col-span-12 md:col-span-5 md:pl-8 space-y-10">
            <div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-cream/50 mb-3">Direct</div>
              <a href="mailto:hello@maya.studio" className="font-display text-2xl md:text-3xl border-b border-cream/30 hover:text-clay transition-colors">
                hello@maya.studio
              </a>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-cream/50 mb-3">Studio</div>
              <p className="text-cream/80 leading-relaxed">Rua das Flores 22<br/>1200 Lisbon, Portugal</p>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-cream/50 mb-3">Availability</div>
              <p className="flex items-center gap-2 text-cream/80">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
                  <span className="relative rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                Booking projects for Q3 2026
              </p>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-cream/50 mb-3">Follow</div>
              <div className="flex flex-wrap gap-3">
                {["Instagram", "TikTok", "YouTube", "Vimeo", "LinkedIn"].map((s) => (
                  <a key={s} href="#" className="text-xs uppercase tracking-[0.2em] border border-cream/30 rounded-full px-3 py-1.5 hover:bg-cream hover:text-ink transition-colors">{s}</a>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-32 pt-8 border-t border-cream/20 flex flex-wrap items-center justify-between text-xs uppercase tracking-[0.25em] text-cream/50 gap-4">
          <span>© 2026 Maya Studio</span>
          <span>Crafted slowly in Lisbon</span>
          <span>v.06</span>
        </div>
      </div>
    </section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <div className="text-[10px] uppercase tracking-[0.25em] text-cream/50 mb-3">{children}</div>;
}

function Field({ label, name, type = "text", required, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <label className="block">
      <Label>{label}{required && " *"}</Label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full bg-transparent border-b border-cream/30 py-3 text-cream placeholder:text-cream/40 focus:outline-none focus:border-clay transition-colors"
      />
    </label>
  );
}

function Chip({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-xs uppercase tracking-[0.2em] rounded-full px-4 py-2 border transition-colors ${
        active
          ? "bg-clay text-cream border-clay"
          : "border-cream/30 text-cream/80 hover:border-cream"
      }`}
    >
      {children}
    </button>
  );
}
