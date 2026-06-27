import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PRODUCTS, ProductCard } from "@/components/site/Product";
import hero from "@/assets/hero.jpg";
import craft from "@/assets/craft.jpg";
import campaign from "@/assets/campaign.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Atelier — Footwear, made with intention" },
      { name: "description", content: "Premium footwear crafted in small, numbered editions. Italian leather. Refined silhouettes." },
      { property: "og:title", content: "Maison Atelier" },
      { property: "og:description", content: "Footwear, made with intention." },
      { property: "og:image", content: hero },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteShell>
      {/* HERO */}
      <section className="relative">
        <div className="grid lg:grid-cols-12 min-h-[88vh]">
          <div className="lg:col-span-7 relative bg-ink order-2 lg:order-1">
            <img
              src={hero}
              alt="Edition N°04 — signature low-top in obsidian leather"
              className="size-full object-cover opacity-95"
              width={1600}
              height={1920}
            />
            <div className="absolute bottom-6 left-6 text-paper/70 text-[11px] uppercase tracking-[0.22em]">
              Edition N°04 / Obsidian
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-between p-8 md:p-12 lg:p-16 bg-paper">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-mute">
              <span className="inline-block size-1.5 bg-accent rounded-full" />
              New — Spring Collection 2026
            </div>

            <div className="reveal">
              <h1 className="display text-[clamp(48px,7vw,110px)] mt-12">
                Footwear,<br />
                <em className="not-italic text-accent">made with</em><br />
                intention.
              </h1>
              <p className="mt-8 text-mute max-w-md leading-relaxed">
                Forty pairs of hands. One hundred and twenty steps. A single shoe, made in the Marche
                hills of Italy — designed to outlast a decade.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  to="/collection"
                  className="inline-flex items-center gap-3 bg-ink text-paper px-7 py-4 text-sm tracking-wider uppercase hover:bg-accent transition-colors"
                >
                  Discover N°04 <span aria-hidden>→</span>
                </Link>
                <Link
                  to="/atelier"
                  className="inline-flex items-center gap-2 px-2 py-4 text-sm tracking-wider uppercase border-b border-ink/40 hover:border-ink"
                >
                  The atelier
                </Link>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 text-[11px] uppercase tracking-[0.22em] text-mute">
              <div><div className="font-display text-2xl text-ink normal-case tracking-tight">N°04</div><div className="mt-1">Current edition</div></div>
              <div><div className="font-display text-2xl text-ink normal-case tracking-tight">312</div><div className="mt-1">Pairs released</div></div>
              <div><div className="font-display text-2xl text-ink normal-case tracking-tight">€420</div><div className="mt-1">From</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTION */}
      <section className="container-x py-24 md:py-32">
        <div className="grid md:grid-cols-[1fr_auto] items-end gap-6 mb-14">
          <div>
            <div className="eyebrow">01 — The Edition</div>
            <h2 className="display text-5xl md:text-6xl mt-4 max-w-2xl">
              Four silhouettes. Released once.
            </h2>
          </div>
          <Link to="/collection" className="text-sm uppercase tracking-[0.22em] border-b border-ink/40 hover:border-ink pb-1">
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
          {PRODUCTS.map((p, i) => <ProductCard key={p.slug} p={p} index={i} />)}
        </div>
      </section>

      {/* BRAND STATEMENT — asymmetric */}
      <section className="bg-bone">
        <div className="container-x py-28 md:py-40 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-2 lg:pt-3">
            <div className="eyebrow">02 — Manifesto</div>
          </div>
          <div className="lg:col-span-8 lg:col-start-3">
            <p className="display text-3xl md:text-5xl leading-[1.05]">
              We make shoes the slow way. Not because it is romantic, but because there is
              <em className="not-italic text-accent"> no other way</em> to make a pair worth keeping.
            </p>
            <div className="hairline mt-12 pt-6 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-mute">
              <span>— Hélène Marchand, Founder</span>
              <span>Paris, MMXXII</span>
            </div>
          </div>
        </div>
      </section>

      {/* CRAFTSMANSHIP — split editorial */}
      <section className="container-x py-24 md:py-32 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <img
            src={craft}
            alt="Hand-stitched welt detail on a derby in dark cognac calfskin"
            loading="lazy"
            className="w-full h-auto"
            width={1400}
            height={1600}
          />
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <div className="eyebrow">03 — Craftsmanship</div>
          <h2 className="display text-4xl md:text-6xl mt-4">A hand on every seam.</h2>
          <p className="mt-6 text-mute leading-relaxed">
            Each pair passes through the hands of forty artisans across the Marche region — from the
            initial cut of vegetable-tanned calfskin to the final hand-polishing under candlelight.
            We sign and number every box.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 text-sm">
            <Spec label="Leather" value="Tuscan vegetable-tanned" />
            <Spec label="Construction" value="Blake-stitched welt" />
            <Spec label="Sole" value="Italian natural rubber" />
            <Spec label="Origin" value="Marche, Italy" />
          </dl>
          <Link to="/atelier" className="inline-flex items-center gap-2 mt-12 text-sm uppercase tracking-[0.22em] border-b border-ink pb-1">
            Inside the atelier →
          </Link>
        </div>
      </section>

      {/* CATEGORY NAV — large type list */}
      <section className="border-y border-line">
        <div className="container-x py-6">
          <div className="eyebrow">04 — Categories</div>
        </div>
        <ul className="border-t border-line">
          {["Low-tops", "High-tops", "Derbies", "Runners", "Limited editions"].map((c, i, arr) => (
            <li key={c} className={i < arr.length - 1 ? "border-b border-line" : ""}>
              <Link
                to="/collection"
                className="container-x flex items-center justify-between py-7 group hover:bg-bone transition-colors"
              >
                <span className="display text-3xl md:text-5xl">{c}</span>
                <span className="text-mute text-sm uppercase tracking-[0.22em] group-hover:text-accent">
                  Explore →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* CAMPAIGN */}
      <section className="relative mt-0">
        <div className="relative h-[85vh] overflow-hidden">
          <img src={campaign} alt="Spring campaign — the obsidian low-top on Paris cobblestone" className="size-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 container-x pb-14 text-paper grid md:grid-cols-[1fr_auto] gap-6 items-end">
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] opacity-70">Campaign — Spring 2026</div>
              <h3 className="display text-5xl md:text-7xl mt-4 max-w-3xl">A quieter way to walk through a loud city.</h3>
            </div>
            <Link to="/journal" className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.22em] border-b border-paper/70 hover:border-accent hover:text-accent pb-1">
              Read the story →
            </Link>
          </div>
        </div>
      </section>

      {/* PRESS */}
      <section className="container-x py-20">
        <div className="eyebrow text-center">As featured in</div>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-8 items-center">
          {["VOGUE", "MONOCLE", "GQ", "WALLPAPER*", "HYPEBEAST"].map((n) => (
            <div key={n} className="font-display text-2xl tracking-[0.18em] text-mute text-center hover:text-ink transition-colors">{n}</div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-bone">
        <div className="container-x py-24 grid md:grid-cols-2 gap-10 items-center">
          <h3 className="display text-4xl md:text-5xl max-w-md">A letter, occasionally. Never noise.</h3>
          <form className="flex border-b border-ink/40" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your email" className="flex-1 bg-transparent py-4 outline-none placeholder:text-mute" />
            <button className="text-[11px] uppercase tracking-[0.22em] px-4 hover:text-accent">Subscribe →</button>
          </form>
        </div>
      </section>
    </SiteShell>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-line pt-3">
      <dt className="eyebrow">{label}</dt>
      <dd className="mt-1 font-display text-lg">{value}</dd>
    </div>
  );
}
