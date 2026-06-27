import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="bg-ink text-paper mt-32">
      <div className="container-x py-20 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="font-display text-3xl tracking-tight">Maison Atelier</div>
          <p className="mt-4 text-paper/70 max-w-xs text-sm leading-relaxed">
            Footwear made with intention. Designed in Paris, crafted by hand in Marche, Italy — in small, numbered editions.
          </p>
          <form
            className="mt-8 flex max-w-sm border-b border-paper/30"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 bg-transparent py-3 outline-none text-paper placeholder:text-paper/40 text-sm"
            />
            <button className="text-[11px] uppercase tracking-[0.22em] text-paper/80 hover:text-paper">
              Subscribe →
            </button>
          </form>
        </div>

        <FooterCol
          title="Shop"
          links={[
            { label: "All footwear", to: "/collection" },
            { label: "New arrivals", to: "/collection" },
            { label: "Limited editions", to: "/collection" },
            { label: "Gift cards", to: "/collection" },
          ]}
        />
        <FooterCol
          title="Maison"
          links={[
            { label: "Our story", to: "/atelier" },
            { label: "Craftsmanship", to: "/atelier" },
            { label: "Journal", to: "/journal" },
            { label: "Stockists", to: "/contact" },
          ]}
        />
        <FooterCol
          title="Service"
          links={[
            { label: "Contact", to: "/contact" },
            { label: "Shipping & returns", to: "/contact" },
            { label: "Size guide", to: "/contact" },
            { label: "FAQ", to: "/contact" },
          ]}
        />
      </div>
      <div className="border-t border-paper/15">
        <div className="container-x py-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-[11px] uppercase tracking-[0.22em] text-paper/60">
          <span>© {new Date().getFullYear()} Maison Atelier — Made in Italy</span>
          <span>Paris · Milano · Tokyo</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; to: string }[] }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-[0.22em] text-paper/50">{title}</div>
      <ul className="mt-5 space-y-2.5 text-sm text-paper/85">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="hover:text-accent transition-colors">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
