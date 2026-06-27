import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import craft from "@/assets/craft.jpg";
import campaign from "@/assets/campaign.jpg";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/atelier")({
  head: () => ({
    meta: [
      { title: "The Atelier — Maison Atelier" },
      { name: "description", content: "How we make a pair of shoes in the Marche hills of Italy — forty hands, one hundred and twenty steps." },
      { property: "og:title", content: "Inside the Atelier — Maison Atelier" },
      { property: "og:image", content: craft },
    ],
  }),
  component: Atelier,
});

function Atelier() {
  return (
    <SiteShell>
      <section className="container-x pt-16 pb-12 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-2"><div className="eyebrow">The Atelier</div></div>
        <h1 className="lg:col-span-10 display text-5xl md:text-7xl lg:text-[112px]">
          We took the long road on purpose.
        </h1>
      </section>

      <section className="relative">
        <img src={craft} alt="Craftsman stitching a derby in the Marche atelier" className="w-full h-[70vh] object-cover" />
      </section>

      <section className="container-x py-24 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-2"><div className="eyebrow">Chapter 01</div></div>
        <div className="lg:col-span-7">
          <h2 className="display text-3xl md:text-5xl leading-tight">
            A small house in Civitanova Marche, founded in 2022. We work with four families of leather
            artisans, none larger than fifteen people. <em className="not-italic text-accent">No factories.</em>
          </h2>
          <p className="mt-8 text-mute leading-relaxed max-w-2xl">
            Our pairs are made on wooden lasts, blake-stitched by hand, and finished with a flame-edged
            sole. The process is unchanged since the 1940s. Only the silhouettes are new.
          </p>
        </div>
      </section>

      <section className="container-x pb-24 grid md:grid-cols-3 gap-8">
        {[
          { n: "01", t: "Cut", d: "Each panel is cut from a single hide by hand, never punched at scale." },
          { n: "02", t: "Last", d: "Wooden lasts are shaped to a foot — not a size chart." },
          { n: "03", t: "Stitch", d: "Blake-stitched welt, sewn over two days by a single maker." },
        ].map((s) => (
          <article key={s.n} className="border-t border-ink pt-6">
            <div className="font-mono text-sm text-mute">{s.n}</div>
            <h3 className="display text-3xl mt-2">{s.t}</h3>
            <p className="mt-3 text-mute leading-relaxed">{s.d}</p>
          </article>
        ))}
      </section>

      <section className="relative">
        <img src={campaign} alt="" className="w-full h-[60vh] object-cover" />
      </section>

      <section className="container-x py-24 grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-2"><div className="eyebrow">Chapter 02 — Materials</div></div>
        <div className="lg:col-span-10 grid md:grid-cols-2 gap-12">
          <p className="display text-3xl md:text-4xl leading-tight">
            Vegetable-tanned in Tuscany. Naturally aged for ninety days. Never coated.
          </p>
          <p className="text-mute leading-relaxed">
            We source from a consortium of seven tanneries in the Val di Chiana that have practiced
            slow vegetable tanning for four generations. The process takes three months instead of
            three days, and uses tree bark instead of chromium. The leather softens with wear and
            takes on the shape of the foot — a feature, not a flaw.
          </p>
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="container-x py-28 grid md:grid-cols-[1fr_auto] gap-6 items-end">
          <h3 className="display text-4xl md:text-6xl">Visit the collection.</h3>
          <Link to="/collection" className="inline-flex items-center gap-3 bg-paper text-ink px-7 py-4 text-sm tracking-[0.22em] uppercase hover:bg-accent hover:text-paper transition-colors">
            Discover N°04 →
          </Link>
        </div>
        <img src={hero} alt="" className="w-full h-[50vh] object-cover opacity-80" />
      </section>
    </SiteShell>
  );
}
