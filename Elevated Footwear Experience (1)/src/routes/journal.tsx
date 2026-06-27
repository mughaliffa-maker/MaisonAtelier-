import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import campaign from "@/assets/campaign.jpg";
import craft from "@/assets/craft.jpg";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — Maison Atelier" },
      { name: "description", content: "Notes from the atelier — campaigns, materials, and the people who make our shoes." },
    ],
  }),
  component: Journal,
});

const POSTS = [
  { n: "N°12", date: "June 2026", title: "A quieter way to walk through a loud city.", excerpt: "Spring 2026 campaign, shot in Lisbon's Bairro Alto over three rain-soaked mornings.", image: campaign, tag: "Campaign" },
  { n: "N°11", date: "May 2026", title: "Why we tan leather the slow way.", excerpt: "Three months in the Val di Chiana, where bark replaces chromium and patience replaces speed.", image: craft, tag: "Materials" },
  { n: "N°10", date: "April 2026", title: "Forty hands. One pair.", excerpt: "Inside the workshop of Famiglia Bernardini, fourth-generation makers in Civitanova Marche.", image: hero, tag: "Atelier" },
];

function Journal() {
  return (
    <SiteShell>
      <section className="container-x pt-16 pb-12 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-2"><div className="eyebrow">Journal</div></div>
        <h1 className="lg:col-span-10 display text-5xl md:text-7xl">Notes from the atelier.</h1>
      </section>

      <section className="container-x pb-32 space-y-16">
        {POSTS.map((post, i) => (
          <article key={post.n} className={`grid lg:grid-cols-12 gap-8 items-center ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <Link to="/journal" className="lg:col-span-7 block overflow-hidden bg-bone group">
              <img src={post.image} alt="" className="w-full aspect-[16/10] object-cover transition-transform duration-[1200ms] group-hover:scale-105" loading="lazy" />
            </Link>
            <div className="lg:col-span-4 lg:col-start-9">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-mute">
                <span>{post.n}</span><span>·</span><span>{post.tag}</span><span>·</span><span>{post.date}</span>
              </div>
              <h2 className="display text-3xl md:text-4xl mt-4 leading-tight">{post.title}</h2>
              <p className="mt-4 text-mute leading-relaxed">{post.excerpt}</p>
              <Link to="/journal" className="inline-block mt-6 text-xs uppercase tracking-[0.22em] border-b border-ink/50 hover:border-ink pb-1">
                Read the entry →
              </Link>
            </div>
          </article>
        ))}
      </section>
    </SiteShell>
  );
}
