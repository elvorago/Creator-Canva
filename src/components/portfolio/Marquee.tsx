const items = ["Lifestyle", "★", "Fashion", "★", "Travel", "★", "Beauty", "★", "Storytelling", "★", "Direction", "★"];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative border-y border-border py-6 overflow-hidden bg-secondary/40">
      <div className="flex marquee whitespace-nowrap gap-12 font-display text-4xl md:text-6xl">
        {row.map((t, i) => (
          <span key={i} className={i % 2 === 1 ? "text-clay" : "italic"}>{t}</span>
        ))}
      </div>
    </div>
  );
}
