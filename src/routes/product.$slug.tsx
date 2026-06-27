import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { SiteShell } from "@/components/site/SiteShell";
import { PRODUCTS, ProductCard } from "@/components/site/Product";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const p = PRODUCTS.find((x) => x.slug === params.slug);
    if (!p) throw notFound();
    return { product: p };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.product.name ?? "Product"} — Maison Atelier` },
      { name: "description", content: `${loaderData?.product.name} — ${loaderData?.product.edition}. Crafted in Marche, Italy.` },
      { property: "og:title", content: `${loaderData?.product.name} — Maison Atelier` },
      { property: "og:image", content: loaderData?.product.image },
    ],
  }),
  notFoundComponent: () => (
    <SiteShell>
      <div className="container-x py-32 text-center">
        <div className="eyebrow">404</div>
        <h1 className="display text-5xl mt-4">This piece is no longer available.</h1>
        <Link to="/collection" className="inline-block mt-8 border-b border-ink pb-1 text-sm uppercase tracking-[0.22em]">
          Back to the collection →
        </Link>
      </div>
    </SiteShell>
  ),
  errorComponent: ({ reset }) => (
    <SiteShell>
      <div className="container-x py-32 text-center">
        <h1 className="display text-4xl">Something went wrong.</h1>
        <button onClick={reset} className="mt-6 text-sm uppercase tracking-[0.22em] border-b border-ink pb-1">Try again</button>
      </div>
    </SiteShell>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const [color, setColor] = useState(product.colorways[0]);
  const [size, setSize] = useState<string | null>(null);
  const sizes = ["39", "40", "41", "42", "43", "44", "45"];

  return (
    <SiteShell>
      <div className="container-x pt-6 pb-4 text-xs uppercase tracking-[0.22em] text-mute">
        <Link to="/" className="hover:text-ink">Maison</Link> <span className="mx-2">/</span>
        <Link to="/collection" className="hover:text-ink">Collection</Link> <span className="mx-2">/</span>
        <span className="text-ink">{product.name}</span>
      </div>

      <section className="grid lg:grid-cols-[1.4fr_1fr] gap-0 lg:gap-12 items-start">
        {/* Gallery */}
        <ProductGallery image={product.image} name={product.name} />

        {/* Info */}
        <div className="px-5 md:px-10 lg:pr-16 py-10 lg:py-16 lg:sticky lg:top-24">
          <div className="eyebrow">{product.edition} · {product.category}</div>
          <h1 className="display text-5xl md:text-6xl mt-3">{product.name}</h1>
          <div className="mt-4 font-mono text-lg tabular-nums">€{product.price.toFixed(0)}.00</div>
          <p className="mt-6 text-mute leading-relaxed">
            A pared-back silhouette in vegetable-tanned Tuscan calfskin. Hand-lasted over a slim
            Italian sole. Made to soften, never to fade.
          </p>

          {/* Colours */}
          <div className="mt-10">
            <div className="flex items-baseline justify-between">
              <div className="eyebrow">Colour — {color}</div>
              <button className="text-[11px] uppercase tracking-[0.22em] text-mute hover:text-ink">Size guide →</button>
            </div>
            <div className="mt-3 flex gap-2">
              {product.colorways.map((c: string) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`size-10 rounded-full border transition-all ${color === c ? "border-ink ring-1 ring-ink ring-offset-2 ring-offset-paper" : "border-line"}`}
                  style={{ background: swatch(c) }}
                  aria-label={c}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mt-8">
            <div className="eyebrow">Size — EU</div>
            <div className="mt-3 grid grid-cols-7 gap-2">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`h-12 text-sm border transition-colors ${
                    size === s ? "bg-ink text-paper border-ink" : "border-line hover:border-ink"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="mt-2 text-xs text-mute">In stock — ships within 48h from Marche, Italy.</div>
          </div>

          {/* CTAs */}
          <div className="mt-8 grid grid-cols-[1fr_auto] gap-2">
            <button className="bg-ink text-paper py-5 text-sm tracking-[0.22em] uppercase hover:bg-accent transition-colors">
              Add to bag — €{product.price}
            </button>
            <button aria-label="Add to wishlist" className="size-[60px] border border-ink/30 hover:border-ink grid place-items-center text-lg">♡</button>
          </div>

          {/* Accordions */}
          <div className="mt-10 divide-y divide-line border-y border-line">
            <Accordion title="Materials & construction" defaultOpen>
              <ul className="space-y-2">
                <li>— Upper: Tuscan vegetable-tanned calfskin (1.4mm)</li>
                <li>— Lining: Full-grain nappa, naturally tanned</li>
                <li>— Sole: Italian natural rubber, 6mm</li>
                <li>— Construction: Blake-stitched, hand-lasted</li>
              </ul>
            </Accordion>
            <Accordion title="Care">
              Wipe with a soft dry cloth. Condition every six months with neutral cream. Store with
              the included cedar shoe trees to preserve the last.
            </Accordion>
            <Accordion title="Shipping & returns">
              Complimentary worldwide shipping. Free 30-day returns. Each pair ships in a signed,
              numbered keepsake box from our atelier in Civitanova Marche.
            </Accordion>
          </div>
        </div>
      </section>

      {/* Recommended */}
      <section className="container-x py-28">
        <div className="flex items-end justify-between mb-10">
          <h2 className="display text-3xl md:text-4xl">You may also consider</h2>
          <Link to="/collection" className="text-xs uppercase tracking-[0.22em] border-b border-ink/40 hover:border-ink pb-1">View all →</Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
          {PRODUCTS.filter((p) => p.slug !== product.slug).map((p, i) => (
            <ProductCard key={p.slug} p={p} index={i} />
          ))}
        </div>
      </section>
    </SiteShell>
  );
}

function swatch(name: string): string {
  const map: Record<string, string> = {
    Blanc: "#f1ece2",
    Ivoire: "#e8e0cf",
    Noir: "#1a1916",
    Encre: "#2a2a30",
    Tabac: "#6b3a23",
    Cognac: "#8a4a25",
    Graphite: "#3a3a3a",
    Sable: "#c9b89a",
    Ardoise: "#5a5a5e",
  };
  return map[name] ?? "#888";
}

function Accordion({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div>
      <button onClick={() => setOpen((s) => !s)} className="w-full flex items-center justify-between py-5 text-left">
        <span className="text-sm uppercase tracking-[0.22em]">{title}</span>
        <span className="text-mute">{open ? "−" : "+"}</span>
      </button>
      {open && <div className="pb-5 text-sm text-mute leading-relaxed">{children}</div>}
    </div>
  );
}

function ProductGallery({ image, name }: { image: string; name: string }) {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [current, setCurrent] = useState(0);
  const slides = [
    { src: image, className: "object-cover" },
    { src: image, className: "object-cover scale-110" },
    { src: image, className: "object-cover saturate-50" },
    { src: image, className: "object-cover" },
  ];

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => { api.off("select", onSelect); };
  }, [api]);

  return (
    <div className="bg-bone">
      <Carousel setApi={setApi} opts={{ loop: true }} className="relative">
        <CarouselContent className="ml-0">
          {slides.map((s, i) => (
            <CarouselItem key={i} className="pl-0">
              <img
                src={s.src}
                alt={i === 0 ? name : ""}
                className={`w-full aspect-[4/5] ${s.className}`}
                loading={i === 0 ? "eager" : "lazy"}
                width={1200}
                height={1500}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4 top-1/2 -translate-y-1/2 bg-paper/80 backdrop-blur border-0 size-10 rounded-full" />
        <CarouselNext className="right-4 top-1/2 -translate-y-1/2 bg-paper/80 backdrop-blur border-0 size-10 rounded-full" />
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => api?.scrollTo(i)}
              aria-label={`Go to image ${i + 1}`}
              className={`h-[2px] transition-all ${current === i ? "w-8 bg-ink" : "w-4 bg-ink/30"}`}
            />
          ))}
        </div>
      </Carousel>
    </div>
  );
}
