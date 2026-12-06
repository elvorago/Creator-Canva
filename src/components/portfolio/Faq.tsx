import { useState } from "react";

const faqs = [
  { q: "What's your typical turnaround?", a: "Short-form: 5–7 days from shoot. Brand films: 2–3 weeks. Rush available for +30%." },
  { q: "Do you travel for shoots?", a: "Yes, anywhere. Travel and accommodation are quoted separately and approved upfront." },
  { q: "Who owns the final content?", a: "You do. Full commercial usage rights are included for all paid deliverables, in perpetuity." },
  { q: "Do you write the concepts or just film?", a: "Both. Most clients hire me end-to-end — concept, direction, shoot, edit. I can also plug into an existing creative team." },
  { q: "Can I see raw footage?", a: "Selects yes, full raws on request. I shoot intentionally so there's not a ton of waste." },
  { q: "How do payments work?", a: "50% to lock the dates, 50% on delivery. Bank transfer or Stripe. Invoices in EUR, USD or GBP." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="px-6 md:px-10 py-32 md:py-48 bg-secondary/30">
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 md:col-span-4">
          <div className="text-xs uppercase tracking-[0.3em] text-clay mb-4">(06) FAQ</div>
          <h2 className="font-display text-5xl md:text-6xl leading-[0.95]">
            Things people <span className="italic text-clay">ask</span>.
          </h2>
          <p className="mt-6 text-sm text-muted-foreground max-w-xs">
            Don't see your question? Drop me a line — I usually reply within a day.
          </p>
        </div>

        <div className="col-span-12 md:col-span-8 md:pl-8">
          <ul className="border-t border-border">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q} className="border-b border-border">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-start justify-between gap-6 py-6 text-left group"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-xl md:text-2xl group-hover:text-clay transition-colors flex-1">
                      <span className="text-muted-foreground text-sm tracking-[0.25em] mr-4">0{i + 1}</span>
                      {f.q}
                    </span>
                    <span className={`mt-2 w-7 h-7 shrink-0 rounded-full border border-border flex items-center justify-center transition-transform duration-500 ${isOpen ? "rotate-45 bg-clay text-cream border-clay" : ""}`}>
                      +
                    </span>
                  </button>
                  <div
                    className="overflow-hidden transition-[grid-template-rows] duration-500 grid"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-12 text-muted-foreground leading-relaxed md:pl-14">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
