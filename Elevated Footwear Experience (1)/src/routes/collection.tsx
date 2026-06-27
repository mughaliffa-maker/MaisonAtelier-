import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteShell } from "@/components/site/SiteShell";
import { PRODUCTS, ProductCard } from "@/components/site/Product";

export const Route = createFileRoute("/collection")({
  head: () => ({
    meta: [
      { title: "The Collection — Maison Atelier" },
      { name: "description", content: "Discover the current edition: four silhouettes, released in numbered runs." },
      { property: "og:title", content: "The Collection — Maison Atelier" },
      { property: "og:description", content: "Four silhouettes, numbered and signed." },
    ],
  }),
  component: Collection,
});

const FILTERS = {
  Category: ["All", "Low-tops", "High-tops", "Derbies", "Runners"],
  Colour: ["Blanc", "Noir", "Tabac", "Graphite", "Cognac"],
  Size: ["39", "40", "41", "42", "43", "44", "45"],
};

function Collection() {
  const [cat, setCat] = useState("All");
  const items = cat === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat);

  return (
    <SiteShell>
      <section className="container-x pt-16 pb-12">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <div className="eyebrow">Edition N°04 — Spring 2026</div>
            <h1 className="display text-5xl md:text-7xl mt-5">The current collection.</h1>
          </div>
          <p className="lg:col-span-4 lg:col-start-9 text-mute leading-relaxed self-end">
            Four silhouettes, released together as a single edition. Each pair numbered, each box
            signed by the maker. Once the edition closes, it does not return.
          </p>
        </div>
      </section>

      {/* Filters bar */}
      <div className="border-y border-line sticky top-16 z-30 bg-paper/90 backdrop-blur">
        <div className="container-x py-4 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="eyebrow mr-2">Category</span>
            {FILTERS.Category.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-3 py-1.5 text-xs tracking-wider uppercase border transition-colors ${
                  cat === c ? "border-ink bg-ink text-paper" : "border-line text-ink/70 hover:border-ink"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-6 text-mute text-xs uppercase tracking-[0.22em]">
            <button className="hover:text-ink">Colour ▾</button>
            <button className="hover:text-ink">Size ▾</button>
            <button className="hover:text-ink">Sort: Featured ▾</button>
            <span>{items.length} pieces</span>
          </div>
        </div>
      </div>

      <section className="container-x py-16">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
          {items.map((p, i) => (
            <ProductCard key={p.slug} p={p} index={i} />
          ))}
        </div>

        <div className="mt-24 text-center">
          <button className="text-sm uppercase tracking-[0.22em] border-b border-ink/50 hover:border-ink pb-1">
            Load more
          </button>
        </div>
      </section>
    </SiteShell>
  );
}
