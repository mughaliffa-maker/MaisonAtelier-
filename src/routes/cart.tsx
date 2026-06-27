import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteShell } from "@/components/site/SiteShell";
import { PRODUCTS } from "@/components/site/Product";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your bag — Maison Atelier" },
      { name: "description", content: "Review the pieces in your bag." },
    ],
  }),
  component: Cart,
});

type Line = { slug: string; size: string; color: string; qty: number };

function Cart() {
  const [lines, setLines] = useState<Line[]>([
    { slug: "no-01-blanc", size: "42", color: "Blanc", qty: 1 },
    { slug: "no-03-tabac", size: "43", color: "Cognac", qty: 1 },
  ]);

  const items = lines.map((l) => ({ ...l, p: PRODUCTS.find((p) => p.slug === l.slug)! }));
  const subtotal = items.reduce((s, l) => s + l.p.price * l.qty, 0);
  const shipping = subtotal > 500 ? 0 : 20;
  const total = subtotal + shipping;

  return (
    <SiteShell>
      <section className="container-x pt-12 pb-6">
        <div className="eyebrow">Bag</div>
        <h1 className="display text-5xl md:text-6xl mt-3">Your selection.</h1>
      </section>

      <section className="container-x pb-24 grid lg:grid-cols-[1.6fr_1fr] gap-12">
        <div className="border-t border-line">
          {items.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-mute">Your bag is empty.</p>
              <Link to="/collection" className="inline-block mt-6 text-sm uppercase tracking-[0.22em] border-b border-ink pb-1">Explore the collection →</Link>
            </div>
          )}
          {items.map((l, idx) => (
            <article key={idx} className="grid grid-cols-[120px_1fr_auto] md:grid-cols-[160px_1fr_auto] gap-5 md:gap-8 py-8 border-b border-line">
              <Link to="/product/$slug" params={{ slug: l.p.slug }} className="block bg-bone aspect-[4/5]">
                <img src={l.p.image} alt={l.p.name} className="size-full object-cover" />
              </Link>
              <div className="min-w-0">
                <div className="font-display text-2xl truncate">{l.p.name}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.22em] text-mute">{l.p.edition}</div>
                <dl className="mt-4 grid grid-cols-2 gap-2 text-sm text-mute max-w-xs">
                  <dt>Colour</dt><dd className="text-ink">{l.color}</dd>
                  <dt>Size</dt><dd className="text-ink">EU {l.size}</dd>
                </dl>
                <div className="mt-5 inline-flex items-center border border-line">
                  <button onClick={() => setLines((ls) => ls.map((x, i) => i === idx ? { ...x, qty: Math.max(1, x.qty - 1) } : x))} className="size-9 hover:bg-bone">−</button>
                  <span className="w-10 text-center text-sm tabular-nums">{l.qty}</span>
                  <button onClick={() => setLines((ls) => ls.map((x, i) => i === idx ? { ...x, qty: x.qty + 1 } : x))} className="size-9 hover:bg-bone">+</button>
                </div>
                <button onClick={() => setLines((ls) => ls.filter((_, i) => i !== idx))} className="ml-6 text-xs uppercase tracking-[0.22em] text-mute hover:text-accent">Remove</button>
              </div>
              <div className="font-mono tabular-nums text-right">€{(l.p.price * l.qty).toFixed(0)}</div>
            </article>
          ))}
        </div>

        <aside className="bg-bone p-8 md:p-10 h-fit lg:sticky lg:top-24">
          <div className="eyebrow">Summary</div>
          <dl className="mt-6 space-y-3 text-sm">
            <Row label="Subtotal" value={`€${subtotal.toFixed(0)}`} />
            <Row label="Shipping" value={shipping === 0 ? "Complimentary" : `€${shipping}`} />
            <Row label="Duties" value="Calculated at checkout" muted />
          </dl>
          <div className="hairline mt-6 pt-6 flex items-baseline justify-between">
            <span className="text-sm uppercase tracking-[0.22em]">Total</span>
            <span className="font-display text-2xl tabular-nums">€{total.toFixed(0)}</span>
          </div>
          <div className="mt-6 flex gap-2">
            <input placeholder="Promotional code" className="flex-1 bg-paper border border-line px-3 py-3 text-sm outline-none focus:border-ink" />
            <button className="px-4 border border-ink text-xs uppercase tracking-[0.22em] hover:bg-ink hover:text-paper">Apply</button>
          </div>
          <button className="mt-6 w-full bg-ink text-paper py-5 text-sm tracking-[0.22em] uppercase hover:bg-accent transition-colors">
            Proceed to checkout →
          </button>
          <p className="mt-4 text-xs text-mute leading-relaxed">
            Secure payment · Free returns · Each pair ships in a numbered keepsake box.
          </p>
        </aside>
      </section>
    </SiteShell>
  );
}

function Row({ label, value, muted = false }: { label: string; value: string; muted?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className="text-mute">{label}</dt>
      <dd className={muted ? "text-mute" : "text-ink tabular-nums"}>{value}</dd>
    </div>
  );
}
