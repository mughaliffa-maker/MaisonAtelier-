import { Link } from "@tanstack/react-router";
import { useState } from "react";

const NAV = [
  { label: "Collection", to: "/collection" },
  { label: "New Arrivals", to: "/collection" },
  { label: "Atelier", to: "/atelier" },
  { label: "Journal", to: "/journal" },
];

export function Announcement() {
  return (
    <div className="bg-ink text-paper overflow-hidden border-b border-ink/40">
      <div className="flex whitespace-nowrap marquee py-2 text-[11px] tracking-[0.22em] uppercase">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="flex shrink-0 items-center gap-12 px-6">
            <span>Complimentary worldwide shipping</span>
            <span aria-hidden>◦</span>
            <span>Edition N°04 — Released 18.06</span>
            <span aria-hidden>◦</span>
            <span>30-day returns</span>
            <span aria-hidden>◦</span>
            <span>Numbered &amp; signed</span>
            <span aria-hidden>◦</span>
            <span>Complimentary worldwide shipping</span>
            <span aria-hidden>◦</span>
            <span>Edition N°04 — Released 18.06</span>
            <span aria-hidden>◦</span>
            <span>30-day returns</span>
            <span aria-hidden>◦</span>
            <span>Numbered &amp; signed</span>
            <span aria-hidden>◦</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Announcement />
      <header className="sticky top-0 z-40 bg-paper/85 backdrop-blur-md border-b border-line">
        <div className="container-x grid grid-cols-[1fr_auto_1fr] items-center h-16">
          <nav className="hidden md:flex items-center gap-8 text-sm">
            {NAV.map((n) => (
              <Link
                key={n.label}
                to={n.to}
                className="text-ink/80 hover:text-ink transition-colors"
                activeProps={{ className: "text-ink" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <button
            className="md:hidden justify-self-start text-sm tracking-widest uppercase"
            onClick={() => setOpen((s) => !s)}
            aria-label="Menu"
          >
            {open ? "Close" : "Menu"}
          </button>

          <Link to="/" className="justify-self-center">
            <span className="font-display text-xl tracking-[0.18em] uppercase">Maison<span className="text-accent">·</span>Atelier</span>
          </Link>

          <div className="justify-self-end flex items-center gap-5 text-sm">
            <Link to="/search" className="hidden md:inline text-ink/70 hover:text-ink">Search</Link>
            <Link to="/account" className="hidden md:inline text-ink/70 hover:text-ink">Account</Link>
            <Link to="/cart" className="text-ink hover:text-accent transition-colors">
              Bag <span className="text-mute">(0)</span>
            </Link>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t border-line bg-paper">
            <div className="container-x py-4 flex flex-col gap-3 text-base">
              {NAV.map((n) => (
                <Link key={n.label} to={n.to} onClick={() => setOpen(false)} className="py-2 border-b border-line/60">
                  {n.label}
                </Link>
              ))}
              <Link to="/search" onClick={() => setOpen(false)} className="py-2">Search</Link>
              <Link to="/account" onClick={() => setOpen(false)} className="py-2">Account</Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
