import { Link } from "@tanstack/react-router";

export type Product = {
  slug: string;
  name: string;
  edition: string;
  price: number;
  image: string;
  category: string;
  colorways: string[];
};

import p1 from "@/assets/product-1.jpg";
import p2 from "@/assets/product-2.jpg";
import p3 from "@/assets/product-3.jpg";
import p4 from "@/assets/product-4.jpg";

export const PRODUCTS: Product[] = [
  { slug: "no-01-blanc", name: "N°01 — Blanc", edition: "Edition 04", price: 420, image: p1, category: "Low-tops", colorways: ["Blanc", "Ivoire", "Ardoise"] },
  { slug: "no-02-noir", name: "N°02 — Noir", edition: "Edition 04", price: 480, image: p2, category: "High-tops", colorways: ["Noir", "Encre"] },
  { slug: "no-03-tabac", name: "N°03 — Tabac", edition: "Edition 03", price: 560, image: p3, category: "Derbies", colorways: ["Tabac", "Cognac", "Noir"] },
  { slug: "no-04-graphite", name: "N°04 — Graphite", edition: "Edition 04", price: 395, image: p4, category: "Runners", colorways: ["Graphite", "Sable"] },
];

export function ProductCard({ p, index = 0 }: { p: Product; index?: number }) {
  return (
    <Link
      to="/product/$slug"
      params={{ slug: p.slug }}
      className="group block hover-rise"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-bone">
        <img
          src={p.image}
          alt={p.name}
          loading={index < 2 ? "eager" : "lazy"}
          className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute left-4 top-4 text-[10px] uppercase tracking-[0.22em] text-ink/70 bg-paper/80 backdrop-blur px-2 py-1">
          {p.edition}
        </div>
        <button
          onClick={(e) => { e.preventDefault(); }}
          aria-label="Add to wishlist"
          className="absolute right-4 top-4 size-9 grid place-items-center bg-paper/80 backdrop-blur text-ink/70 hover:text-accent opacity-0 group-hover:opacity-100 transition-opacity"
        >
          ♡
        </button>
      </div>
      <div className="mt-5 grid grid-cols-[1fr_auto] gap-2 items-baseline">
        <div className="min-w-0">
          <div className="font-display text-xl tracking-tight truncate">{p.name}</div>
          <div className="mt-1 text-xs text-mute">{p.category} · {p.colorways.length} colourways</div>
        </div>
        <div className="font-mono text-sm tabular-nums">€{p.price}</div>
      </div>
    </Link>
  );
}
