const brands = ["Aesop", "Mango", "Rare Beauty", "&Tradition", "Lume", "Acne Studios", "COS", "Glossier", "Byredo", "Muji", "Kinfolk", "Apartamento"];

export function Brands() {
  return (
    <section id="brands" className="px-6 md:px-10 py-32 md:py-44 bg-secondary/30">
      <div className="text-xs uppercase tracking-[0.3em] text-clay mb-4">(06) Trusted by</div>
      <h2 className="font-display text-5xl md:text-7xl mb-16 max-w-3xl">
        Brand <span className="italic text-clay">collaborations</span>.
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 border-t border-border">
        {brands.map((b) => (
          <div key={b} className="font-display text-2xl md:text-3xl py-8 px-4 border-b border-r border-border last:border-r-0 text-center hover:bg-background hover:text-clay transition-colors duration-500 cursor-default">
            {b}
          </div>
        ))}
      </div>
    </section>
  );
}
