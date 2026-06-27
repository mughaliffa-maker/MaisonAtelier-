import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";

export const Route = createFileRoute("/search")({
  head: () => ({ meta: [{ title: "Search — Maison Atelier" }] }),
  component: () => (
    <SiteShell>
      <section className="container-x py-24 max-w-3xl">
        <div className="eyebrow">Search</div>
        <h1 className="display text-5xl mt-3">What are you looking for?</h1>
        <input
          autoFocus
          placeholder="Try ‘derby’, ‘N°04’, ‘tabac’…"
          className="mt-10 w-full bg-transparent border-b border-ink py-5 text-2xl font-display outline-none"
        />
        <div className="mt-10 eyebrow">Suggested</div>
        <ul className="mt-4 space-y-3">
          {["Edition N°04", "Low-tops in obsidian", "Hand-stitched derbies", "Limited — Tabac"].map((s) => (
            <li key={s} className="border-b border-line pb-3 text-lg hover:text-accent cursor-pointer">{s}</li>
          ))}
        </ul>
      </section>
    </SiteShell>
  ),
});
